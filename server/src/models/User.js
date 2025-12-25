import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters'],
    select: false,
  },
  phoneNumber: {
    type: String,
    trim: true,
  },
  ward: {
    type: String,
    required: [true, 'Ward/Branch name is required'],
  },
  stake: {
    type: String,
    required: [true, 'Stake/District name is required'],
  },
  organizations: [{
    name: {
      type: String,
      enum: ['YW', 'YM', 'RS', 'EQ', 'Primary', 'SA', 'Ward-Wide'],
      required: true,
    },
    role: {
      type: String,
      enum: ['Member', 'Committee Member', 'Leader', 'Administrator'],
      default: 'Member',
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
  }],
  profilePhoto: {
    type: String,
    default: '',
  },
  isEmailVerified: {
    type: Boolean,
    default: false,
  },
  emailVerificationToken: String,
  emailVerificationExpire: Date,
  passwordResetToken: String,
  passwordResetExpire: Date,
  refreshToken: String,
  twoFactorEnabled: {
    type: Boolean,
    default: false,
  },
  notificationPreferences: {
    email: {
      taskAssignments: { type: Boolean, default: true },
      budgetApprovals: { type: Boolean, default: true },
      activityUpdates: { type: Boolean, default: true },
      comments: { type: Boolean, default: true },
      reminders: { type: Boolean, default: true },
    },
    inApp: {
      taskAssignments: { type: Boolean, default: true },
      budgetApprovals: { type: Boolean, default: true },
      activityUpdates: { type: Boolean, default: true },
      comments: { type: Boolean, default: true },
      reminders: { type: Boolean, default: true },
    },
    quietHours: {
      enabled: { type: Boolean, default: false },
      start: { type: String, default: '22:00' },
      end: { type: String, default: '08:00' },
    },
  },
  displayPreferences: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light',
    },
    dateFormat: {
      type: String,
      enum: ['12hr', '24hr'],
      default: '12hr',
    },
    firstDayOfWeek: {
      type: String,
      enum: ['Sunday', 'Monday'],
      default: 'Sunday',
    },
  },
  privacySettings: {
    profileVisibility: {
      type: String,
      enum: ['public', 'leaders-only', 'private'],
      default: 'public',
    },
    showContactInfo: {
      type: Boolean,
      default: true,
    },
    showActivityParticipation: {
      type: Boolean,
      default: true,
    },
  },
  lastLogin: Date,
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate JWT token
userSchema.methods.generateAuthToken = function() {
  return jwt.sign(
    { id: this._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

// Generate refresh token
userSchema.methods.generateRefreshToken = function() {
  const refreshToken = jwt.sign(
    { id: this._id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRE }
  );
  
  this.refreshToken = refreshToken;
  return refreshToken;
};

// Generate email verification token
userSchema.methods.generateEmailVerificationToken = function() {
  const verificationToken = crypto.randomBytes(32).toString('hex');
  
  this.emailVerificationToken = crypto
    .createHash('sha256')
    .update(verificationToken)
    .digest('hex');
  
  this.emailVerificationExpire = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  
  return verificationToken;
};

// Generate password reset token
userSchema.methods.generatePasswordResetToken = function() {
  const resetToken = crypto.randomBytes(32).toString('hex');
  
  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  
  this.passwordResetExpire = Date.now() + 60 * 60 * 1000; // 1 hour
  
  return resetToken;
};

// Get user's primary organization
userSchema.methods.getPrimaryOrganization = function() {
  return this.organizations.find(org => org.isPrimary) || this.organizations[0];
};

// Check if user has role in any organization
userSchema.methods.hasRole = function(role) {
  return this.organizations.some(org => org.role === role);
};

// Check if user is leader in any organization
userSchema.methods.isLeader = function() {
  return this.organizations.some(org => 
    org.role === 'Leader' || org.role === 'Administrator'
  );
};

const User = mongoose.model('User', userSchema);

export default User;
