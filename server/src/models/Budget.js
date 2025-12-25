import mongoose from 'mongoose';

const budgetSchema = new mongoose.Schema({
  organization: {
    type: String,
    enum: ['YW', 'YM', 'RS', 'EQ', 'Primary', 'SA', 'Ward-Wide'],
    required: true,
  },
  ward: {
    type: String,
    required: true,
  },
  fiscalYear: {
    type: Number,
    required: true,
  },
  annualAllocation: {
    type: Number,
    required: true,
    min: [0, 'Annual allocation must be positive'],
  },
  spent: {
    type: Number,
    default: 0,
  },
  remaining: {
    type: Number,
  },
  activities: [{
    activity: { type: mongoose.Schema.Types.ObjectId, ref: 'Activity' },
    allocated: Number,
    spent: Number,
  }],
  adjustments: [{
    amount: Number,
    reason: String,
    adjustedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    date: { type: Date, default: Date.now },
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
});

// Calculate remaining budget before saving
budgetSchema.pre('save', function(next) {
  this.remaining = this.annualAllocation - this.spent;
  next();
});

// Index for queries
budgetSchema.index({ organization: 1, fiscalYear: 1 });

const Budget = mongoose.model('Budget', budgetSchema);

export default Budget;
