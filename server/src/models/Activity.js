import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  title: {
    type: String,
    required: function () { return this.status !== 'Draft' },
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  targetAudience: [{
    type: String,
    enum: ['YW', 'YM', 'RS', 'EQ', 'Primary', 'SA', 'Ward-Wide'],
    required: function () { return this.status !== 'Draft' },
  }],
  activityType: {
    type: String,
    enum: ['Social & Recreation', 'Service Project', 'Spiritual Enrichment', 'Educational Workshop', 'Sports & Athletics', 'Cultural Celebration', 'Combined Activity', 'Other'],
    required: function () { return this.status !== 'Draft' },
  },
  activityTypeOther: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters'],
  },
  date: {
    type: Date,
    required: function () { return this.status !== 'Draft' },
  },
  startTime: {
    type: String,
    required: function () { return this.status !== 'Draft' },
  },
  duration: {
    hours: { type: Number, default: 0 },
    minutes: { type: Number, default: 0 },
  },
  venue: {
    name: String,
    address: String,
  },
  expectedAttendance: {
    type: Number,
    min: [1, 'Expected attendance must be at least 1'],
  },
  goals: {
    primary: {
      type: String,
      required: function () { return this.status !== 'Draft' },
      maxlength: [300, 'Primary goal cannot exceed 300 characters'],
    },
    secondary: [{
      type: String,
      maxlength: [150, 'Secondary goal cannot exceed 150 characters'],
    }],
    alignmentWithTheme: {
      type: String,
      maxlength: [200, 'Theme alignment cannot exceed 200 characters'],
    },
    scripturalReferences: [String],
    expectedOutcomes: [{
      type: String,
      enum: [
        'Strengthened faith and testimony',
        'Improved relationships and unity',
        'Service opportunities',
        'Skill development',
        'Spiritual knowledge',
        'Fun and recreation',
        'Other'
      ],
    }],
    outcomeOther: String,
  },
  program: {
    overview: {
      type: String,
      maxlength: [2000, 'Program overview cannot exceed 2000 characters'],
    },
    schedule: [{
      startTime: String,
      endTime: String,
      duration: Number, // in minutes
      activityName: String,
      personResponsible: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      notes: String,
      segmentType: {
        type: String,
        enum: ['opening', 'main', 'closing', 'other'],
        default: 'other',
      },
    }],
    templateUsed: String,
    materials: [{
      itemName: String,
      quantity: Number,
      unit: String,
      assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      estimatedCost: { type: Number, default: 0 },
      status: { type: String, enum: ['pending', 'acquired'], default: 'pending' },
    }],
    documents: [{
      fileName: String,
      fileType: String,
      fileSize: Number,
      fileUrl: String,
      uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      uploadedAt: { type: Date, default: Date.now },
    }],
  },
  budget: {
    totalBudget: { type: Number, default: 0, min: 0, max: 500000 },
    categories: [{
      name: {
        type: String,
        enum: [
          'Food & Refreshments',
          'Transportation',
          'Venue/Facility Rental',
          'Supplies & Materials',
          'Decorations',
          'Equipment Rental',
          'Entertainment/Speakers',
          'Printing & Publications',
          'Awards & Prizes',
          'Miscellaneous'
        ],
      },
      customName: String, // For custom categories
      estimated: { type: Number, default: 0 },
      actual: { type: Number, default: 0 },
      description: String,
      lineItems: [{
        item: String,
        cost: Number,
      }],
    }],
    totalEstimated: { type: Number, default: 0 },
    totalActual: { type: Number, default: 0 },
    variance: { type: Number, default: 0 },
    fundingSource: {
      type: String,
      enum: ['Organizational Budget', 'Ward Budget', 'Participant Contributions', 'Fundraiser', 'Combination'],
      default: 'Organizational Budget',
    },
    fundingSources: [String], // For combination
    costPerPerson: Number, // For participant contributions
    fundraiserActivityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Activity' },
    budgetNotes: {
      type: String,
      maxlength: [300, 'Budget notes cannot exceed 300 characters'],
    },
    requiresApproval: { type: Boolean, default: false },
    approvalLevel: {
      type: String,
      enum: ['None', 'Leader', 'Bishop'],
      default: 'None',
    },
    expenses: [{
      date: { type: Date, default: Date.now },
      category: String,
      amount: Number,
      description: String,
      vendor: String,
      paymentMethod: String,
      receipt: String,
      addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    }],
  },
  committee: {
    chair: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: function () { return this.status !== 'Draft' },
    },
    members: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      role: String,
      contactPreference: {
        type: String,
        enum: ['Email', 'Phone', 'Both'],
        default: 'Both',
      },
    }],
    communicationMethods: [{
      type: String,
      enum: ['In-app messaging', 'Email updates', 'Group chat', 'Phone tree'],
    }],
    groupChatLink: String,
  },
  tasks: [{
    title: {
      type: String,
      required: true,
      maxlength: [100, 'Task title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      maxlength: [200, 'Task description cannot exceed 200 characters'],
    },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    dueDate: Date,
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started',
    },
    completed: { type: Boolean, default: false },
    completedAt: Date,
    linkedBudgetCategory: String,
  }],
  status: {
    type: String,
    enum: ['Draft', 'Pending Approval', 'Approved', 'In Progress', 'Completed', 'Cancelled'],
    default: 'Draft',
  },
  approvals: [{
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: Date,
    comments: String,
    decision: {
      type: String,
      enum: ['approved', 'rejected'],
    },
  }],
  documents: [{
    name: String,
    type: String,
    url: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    uploadedAt: { type: Date, default: Date.now },
  }],
  attendance: {
    tracked: { type: Boolean, default: false },
    count: { type: Number, default: 0 },
    participants: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      attended: { type: Boolean, default: false },
    }],
  },
  sharing: {
    isPublic: { type: Boolean, default: false },
    viewPermissions: {
      type: String,
      enum: ['Committee Members Only', 'All Organization Members', 'Custom'],
      default: 'Committee Members Only',
    },
    sharedWith: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      permission: {
        type: String,
        enum: ['View', 'Comment', 'Edit'],
        default: 'View',
      },
      expiresAt: Date,
    }],
    shareLink: String,
    shareLinkExpires: Date,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  organization: {
    type: String,
    enum: ['YW', 'YM', 'RS', 'EQ', 'Primary', 'SA', 'Ward-Wide'],
    required: function () { return this.status !== 'Draft' },
  },
  isArchived: {
    type: Boolean,
    default: false,
  },
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    createdAt: { type: Date, default: Date.now },
    mentions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  }],
  activityFeed: [{
    action: String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    details: String,
    timestamp: { type: Date, default: Date.now },
  }],
}, {
  timestamps: true,
});

// Indexes for better query performance
activitySchema.index({ date: 1, organization: 1 });
activitySchema.index({ status: 1 });
activitySchema.index({ 'committee.chair': 1 });
activitySchema.index({ 'committee.members.user': 1 });
activitySchema.index({ createdBy: 1 });

// Calculate budget variance and approval requirements before saving
activitySchema.pre('save', function(next) {
  // Calculate budget variance
  if (this.budget && this.budget.totalEstimated && this.budget.totalActual) {
    this.budget.variance = this.budget.totalActual - this.budget.totalEstimated;
  }
  
  // Determine approval requirements based on budget (Philippine Peso thresholds)
  if (this.budget && this.budget.totalBudget) {
    const totalBudget = this.budget.totalBudget;
    if (totalBudget > 25000) {
      this.budget.requiresApproval = true;
      this.budget.approvalLevel = 'Bishop';
    } else if (totalBudget > 10000) {
      this.budget.requiresApproval = true;
      this.budget.approvalLevel = 'Leader';
    } else {
      this.budget.requiresApproval = false;
      this.budget.approvalLevel = 'None';
    }
  }
  
  next();
});

// Virtual for days until activity
activitySchema.virtual('daysUntil').get(function() {
  const now = new Date();
  const activityDate = new Date(this.date);
  const diffTime = activityDate - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for activity completion percentage
activitySchema.virtual('completionPercentage').get(function() {
  if (!this.tasks || this.tasks.length === 0) return 100;
  const completedTasks = this.tasks.filter(task => task.completed).length;
  return Math.round((completedTasks / this.tasks.length) * 100);
});

const Activity = mongoose.model('Activity', activitySchema);

export default Activity;
