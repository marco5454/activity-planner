import Activity from '../models/Activity.js';
import Notification from '../models/Notification.js';

/**
 * @desc    Get all activities
 * @route   GET /api/activities
 * @access  Private
 */
export const getActivities = async (req, res) => {
  try {
    const { organization, status, startDate, endDate, search } = req.query;

    // Build query
    const query = {};

    // Filter by organization if user is not admin
    if (organization) {
      query.organization = organization;
    } else {
      // Filter by user's organizations
      const userOrgs = req.user.organizations.map(org => org.name);
      query.organization = { $in: userOrgs };
    }

    if (status) {
      query.status = status;
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { 'goals.primary': { $regex: search, $options: 'i' } },
      ];
    }

    // Permission filter: include activities user can view
    const userId = req.user._id;
    const permissionFilter = {
      $or: [
        { createdBy: userId },
        { 'committee.chair': userId },
        { 'committee.members.user': userId },
        { 'sharing.viewPermissions': 'All Organization Members' },
        { 'sharing.sharedWith.user': userId },
      ]
    };

    const activities = await Activity.find({ $and: [query, permissionFilter] })
      .populate('createdBy', 'fullName email')
      .populate('committee.chair', 'fullName email phoneNumber')
      .populate('committee.members.user', 'fullName email')
      .sort({ date: 1 });

    res.status(200).json({
      status: 'success',
      results: activities.length,
      data: { activities },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching activities',
    });
  }
};

/**
 * @desc    Get single activity
 * @route   GET /api/activities/:id
 * @access  Private
 */
export const getActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .populate('createdBy', 'fullName email')
      .populate('committee.chair', 'fullName email phoneNumber')
      .populate('committee.members.user', 'fullName email phoneNumber')
      .populate('tasks.assignedTo', 'fullName email')
      .populate('comments.user', 'fullName profilePhoto')
      .populate('activityFeed.user', 'fullName');

    if (!activity) {
      return res.status(404).json({
        status: 'error',
        message: 'Activity not found',
      });
    }

    // View permission check
    const userId = req.user._id.toString();
    const isCreator = activity.createdBy.toString() === userId;
    const isChair = activity.committee?.chair?.toString() === userId;
    const isCommitteeMember = (activity.committee?.members || []).some(m => m.user?.toString() === userId);
    const isShared = (activity.sharing?.sharedWith || []).some(s => s.user?.toString() === userId && ['View','Comment','Edit'].includes(s.permission));
    const isOrgWide = activity.sharing?.viewPermissions === 'All Organization Members';

    if (!isCreator && !isChair && !isCommitteeMember && !isShared && !isOrgWide) {
      return res.status(403).json({ status: 'error', message: 'Not authorized to view this activity' });
    }

    res.status(200).json({
      status: 'success',
      data: { activity },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error fetching activity',
    });
  }
};

/**
 * @desc    Upload activity documents
 * @route   POST /api/activities/:id/documents
 * @access  Private
 */
export const uploadActivityDocument = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) {
      return res.status(404).json({ status: 'error', message: 'Activity not found' });
    }

    // Permission: creator, chair, leader
    const userId = req.user._id.toString();
    const isCreator = activity.createdBy.toString() === userId;
    const isChair = activity.committee?.chair?.toString() === userId;
    const isLeader = req.user.isLeader && req.user.isLeader();
    if (!isCreator && !isChair && !isLeader) {
      return res.status(403).json({ status: 'error', message: 'Not authorized to upload documents' });
    }

    const files = req.files || [];
    const docs = files.map(file => ({
      fileName: file.originalname,
      fileType: file.mimetype,
      fileSize: file.size,
      fileUrl: `/uploads/activities/${activity._id}/${file.filename}`,
      uploadedBy: req.user._id,
      uploadedAt: new Date(),
    }));

    activity.program = activity.program || {};
    activity.program.documents = [...(activity.program.documents || []), ...docs];
    await activity.save();

    res.status(201).json({ status: 'success', data: { documents: docs } });
  } catch (error) {
    const statusCode = error.name === 'ValidationError' ? 400 : 500;
    res.status(statusCode).json({ status: 'error', message: error.message || 'Error uploading documents', errors: error.errors || undefined });
  }
};

/**
 * @desc    Delete activity document
 * @route   DELETE /api/activities/:id/documents/:docId
 * @access  Private
 */
export const deleteActivityDocument = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) {
      return res.status(404).json({ status: 'error', message: 'Activity not found' });
    }

    const docId = req.params.docId;
    const docs = activity.program?.documents || [];
    const doc = docs.id ? docs.id(docId) : docs.find(d => d._id?.toString() === docId);
    if (!doc) {
      return res.status(404).json({ status: 'error', message: 'Document not found' });
    }

    // Permission: creator, chair, leader
    const userId = req.user._id.toString();
    const isCreator = activity.createdBy.toString() === userId;
    const isChair = activity.committee?.chair?.toString() === userId;
    const isLeader = req.user.isLeader && req.user.isLeader();
    if (!isCreator && !isChair && !isLeader) {
      return res.status(403).json({ status: 'error', message: 'Not authorized to delete documents' });
    }

    // Remove file from disk
    const filePath = doc.fileUrl?.startsWith('/') ? doc.fileUrl.slice(1) : doc.fileUrl;
    try {
      const abs = filePath ? require('path').resolve(process.cwd(), filePath) : null;
      if (abs) require('fs').unlinkSync(abs);
    } catch {}

    // Remove from activity
    activity.program.documents = docs.filter(d => (d._id?.toString() || d._id) !== docId);
    await activity.save();

    res.status(200).json({ status: 'success', message: 'Document deleted' });
  } catch (error) {
    const statusCode = error.name === 'ValidationError' ? 400 : 500;
    res.status(statusCode).json({ status: 'error', message: error.message || 'Error deleting document', errors: error.errors || undefined });
  }
};

/**
 * @desc    Create new activity
 * @route   POST /api/activities
 * @access  Private
 */
export const createActivity = async (req, res) => {
  try {
    const activityData = {
      ...req.body,
      createdBy: req.user.id,
      activityFeed: [{
        action: 'created',
        user: req.user.id,
        details: 'Activity created',
      }],
    };

    const activity = await Activity.create(activityData);

    // Populate created activity
    await activity.populate('createdBy', 'fullName email');
    await activity.populate('committee.chair', 'fullName email');

    res.status(201).json({
      status: 'success',
      message: 'Activity created successfully',
      data: { activity },
    });
  } catch (error) {
    const statusCode = error.name === 'ValidationError' ? 400 : 500;
    res.status(statusCode).json({
      status: 'error',
      message: error.message || 'Error creating activity',
      errors: error.errors || undefined,
    });
  }
};

/**
 * @desc    Update activity
 * @route   PUT /api/activities/:id
 * @access  Private
 */
export const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        status: 'error',
        message: 'Activity not found',
      });
    }

    // Check permissions
    const isCreator = activity.createdBy?.toString() === req.user.id;
    const isChair = activity.committee?.chair?.toString() === req.user.id;
    const isLeader = typeof req.user.isLeader === 'function' ? req.user.isLeader() : !!req.user.isLeader;

    if (!isCreator && !isChair && !isLeader) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this activity',
      });
    }

    // Update activity
    Object.assign(activity, req.body);

    // Add to activity feed
    activity.activityFeed.push({
      action: 'updated',
      user: req.user.id,
      details: 'Activity updated',
    });

    await activity.save();

    res.status(200).json({
      status: 'success',
      message: 'Activity updated successfully',
      data: { activity },
    });
  } catch (error) {
    const statusCode = error.name === 'ValidationError' ? 400 : 500;
    res.status(statusCode).json({
      status: 'error',
      message: error.message || 'Error updating activity',
      errors: error.errors || undefined,
    });
  }
};

/**
 * @desc    Delete activity
 * @route   DELETE /api/activities/:id
 * @access  Private
 */
export const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        status: 'error',
        message: 'Activity not found',
      });
    }

    // Check permissions
    const isCreator = activity.createdBy.toString() === req.user.id;
    const isLeader = req.user.isLeader();

    if (!isCreator && !isLeader) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this activity',
      });
    }

    await activity.deleteOne();

    res.status(200).json({
      status: 'success',
      message: 'Activity deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Error deleting activity',
    });
  }
};

/**
 * @desc    Approve activity (leader only)
 * @route   POST /api/activities/:id/approve
 * @access  Private (Leader)
 */
export const approveActivity = async (req, res) => {
  try {
    const { decision, comments } = req.body;

    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        status: 'error',
        message: 'Activity not found',
      });
    }

    // Add approval
    activity.approvals.push({
      approvedBy: req.user.id,
      approvedAt: Date.now(),
      decision,
      comments,
    });

    activity.status = decision === 'approved' ? 'Approved' : 'Draft';

    // Add to activity feed
    activity.activityFeed.push({
      action: decision === 'approved' ? 'approved' : 'rejected',
      user: req.user.id,
      details: comments || `Activity ${decision}`,
    });

    await activity.save();

    // Create notification for activity creator
    await Notification.create({
      recipient: activity.createdBy,
      type: 'approval_decision',
      title: `Activity ${decision}`,
      message: `Your activity "${activity.title}" has been ${decision}`,
      relatedActivity: activity._id,
      relatedUser: req.user.id,
      priority: 'high',
    });

    res.status(200).json({
      status: 'success',
      message: `Activity ${decision} successfully`,
      data: { activity },
    });
  } catch (error) {
    const statusCode = error.name === 'ValidationError' ? 400 : 500;
    res.status(statusCode).json({
      status: 'error',
      message: error.message || 'Error approving activity',
      errors: error.errors || undefined,
    });
  }
};

/**
 * @desc    Duplicate activity
 * @route   POST /api/activities/:id/duplicate
 * @access  Private
 */
export const duplicateActivity = async (req, res) => {
  try {
    const original = await Activity.findById(req.params.id);

    if (!original) {
      return res.status(404).json({
        status: 'error',
        message: 'Activity not found',
      });
    }

    // Create duplicate
    const duplicate = new Activity({
      ...original.toObject(),
      _id: undefined,
      title: `${original.title} (Copy)`,
      status: 'Draft',
      createdBy: req.user.id,
      date: undefined,
      startTime: undefined,
      approvals: [],
      attendance: { tracked: false, count: 0, participants: [] },
      activityFeed: [{
        action: 'created',
        user: req.user.id,
        details: 'Activity duplicated',
      }],
      createdAt: undefined,
      updatedAt: undefined,
    });

    await duplicate.save();

    res.status(201).json({
      status: 'success',
      message: 'Activity duplicated successfully',
      data: { activity: duplicate },
    });
  } catch (error) {
    const statusCode = error.name === 'ValidationError' ? 400 : 500;
    res.status(statusCode).json({
      status: 'error',
      message: error.message || 'Error duplicating activity',
      errors: error.errors || undefined,
    });
  }
};
