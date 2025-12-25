import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Activity title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  targetAudience: [{
    type: String,
    enum: ['YW', 'YM', 'RS', 'EQ', 'Primary', 'SA', 'Ward-Wide'],
    required: true,
  }],
  activityType: {
    type: String,
    enum: ['Social', 'Service', 'Spiritual', 'Recreational', 'Educational', 'Combined'],
    required: true,
  },
  date: {
    type: Date,
    required: [true, 'Activity date is required'],
  },
  startTime: {
    type: String,
    required: true,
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
      required: true,
      maxlength: [500, 'Primary goal cannot exceed 500 characters'],
    },
    secondary: [{
      type: String,
      maxlength: [500, 'Secondary goal cannot exceed 500 characters'],
    }],
    annualTheme: String,
    learningOutcomes: [String],
    spiritualFocus: String,
  },
  program: {
    outline: String,
    agenda: [{
      startTime: String,
      endTime: String,
      item: String,
      presenter: String,
      notes: String,
    }],
    preparedPrograms: [{
      name: String,
      type: { type: String, enum: ['template', 'file', 'link'] },
      content: String,
      url: String,
    }],
    materials: [{
      item: String,
      quantity: Number,
      assigned: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      completed: { type: Boolean, default: false },
    }],
  },
  budget: {
    categories: [{
      name: {
        type: String,
        enum: [
          'Food & Refreshments',
          'Supplies & Materials',
          'Venue/Facility Rental',
          'Transportation & Travel',
          'Entertainment & Speakers',
          'Decorations & Ambiance',
          'Printing & Publications',
          'Awards & Gifts',
          'Miscellaneous'
        ],
      },
      estimated: { type: Number, default: 0 },
      actual: { type: Number, default: 0 },
      notes: String,
    }],
    totalEstimated: { type: Number, default: 0 },
    totalActual: { type: Number, default: 0 },
    variance: { type: Number, default: 0 },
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
      required: true,
    },
    members: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      role: String,
    }],
  },
  tasks: [{
    title: String,
    description: String,
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    dueDate: Date,
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    completed: { type: Boolean, default: false },
    completedAt: Date,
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
    sharedWith: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      permission: {
        type: String,
        enum: ['view', 'comment', 'edit'],
        default: 'view',
      },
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
    required: true,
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

// Calculate budget variance before saving
activitySchema.pre('save', function(next) {
  if (this.budget && this.budget.totalEstimated && this.budget.totalActual) {
    this.budget.variance = this.budget.totalActual - this.budget.totalEstimated;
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
