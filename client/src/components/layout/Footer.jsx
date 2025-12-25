import { Mail, Phone, Clock, Facebook, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-off-white border-t border-gray-200 mt-auto ml-0 lg:ml-60">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand & Mission */}
          <div>
            <h3 className="text-2xl font-semibold text-navy mb-3" style={{ fontFamily: 'Source Serif Pro, serif' }}>
              Activity Planner
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3 max-w-xs">
              Empowering church leaders and committees to plan meaningful activities that strengthen faith and build community.
            </p>
            <p className="text-sm italic text-primary">
              "Planning with purpose, serving with love"
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/dashboard" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/activities/create" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Create Activity
                </Link>
              </li>
              <li>
                <Link to="/activities" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  My Activities
                </Link>
              </li>
              <li>
                <Link to="/calendar" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Calendar View
                </Link>
              </li>
              <li>
                <Link to="/budgets" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Budget Reports
                </Link>
              </li>
              <li>
                <Link to="/settings" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  User Settings
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/resources/activity-ideas" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Activity Ideas & Templates
                </Link>
              </li>
              <li>
                <Link to="/resources/budget-guide" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Budget Planning Guide
                </Link>
              </li>
              <li>
                <Link to="/resources/best-practices" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Committee Best Practices
                </Link>
              </li>
              <li>
                <Link to="/resources/program-examples" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Program Examples
                </Link>
              </li>
              <li>
                <Link to="/resources/training" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Training Videos
                </Link>
              </li>
              <li>
                <Link to="/resources/documentation" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-gray-600 hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => {/* Open feedback modal */}}
                  className="text-sm text-gray-600 hover:text-primary transition-colors flex items-center"
                >
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Feedback & Suggestions
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="mailto:support@activityplanner.ph" 
                  className="text-sm text-gray-600 hover:text-primary transition-colors flex items-center"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  support@activityplanner.ph
                </a>
              </li>
              <li>
                <a 
                  href="tel:+63XXXXXXXXX" 
                  className="text-sm text-gray-600 hover:text-primary transition-colors flex items-center"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  +63 (XXX) XXX-XXXX
                </a>
              </li>
              <li className="flex items-start text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Monday - Saturday</p>
                  <p>9:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Connect with us</p>
              <div className="flex space-x-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 hover:bg-primary text-gray-600 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://messenger.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 hover:bg-primary text-gray-600 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Messenger"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a
                  href="mailto:support@activityplanner.ph"
                  className="w-10 h-10 rounded-full bg-gray-200 hover:bg-primary text-gray-600 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            {/* Copyright */}
            <p className="text-xs text-gray-500">
              © {currentYear} Activity Planner. All rights reserved.
            </p>

            {/* Version (Optional) */}
            <p className="text-xs text-gray-400">
              Version 2.0
            </p>

            {/* Legal Links */}
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <button 
                onClick={() => {/* Open privacy policy modal */}}
                className="hover:text-primary transition-colors"
              >
                Privacy Policy
              </button>
              <span>·</span>
              <button 
                onClick={() => {/* Open terms modal */}}
                className="hover:text-primary transition-colors"
              >
                Terms of Service
              </button>
              <span>·</span>
              <button 
                onClick={() => {/* Open data security modal */}}
                className="hover:text-primary transition-colors"
              >
                Data Security
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
