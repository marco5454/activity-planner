# Quick Start Guide

## ✅ Current Status: Application Running!

Your Activity Planner application is **up and running**:
- 🎨 **Frontend:** http://localhost:5173
- 🔧 **Backend:** http://localhost:5000

## 🚀 What You Can Do Right Now

### 1. View the Application
Open your browser to: **http://localhost:5173**

You'll see the login page with the clean, LDS-inspired design using Roboto font.

### 2. Explore the Code

**Frontend (React + Vite):**
```
client/src/
├── pages/          # All pages (Login, Dashboard, Activities, etc.)
├── components/     # Reusable components (Navbar, Sidebar, etc.)
├── context/        # Auth context for user state
└── services/       # API service layer
```

**Backend (Node + Express):**
```
server/src/
├── models/         # Mongoose schemas (User, Activity, etc.)
├── controllers/    # Route logic
├── routes/         # API endpoints
└── middleware/     # Auth, validation, error handling
```

### 3. Test the System

**Important:** The app needs MongoDB to create users and store data.

#### Option A: Quick Test Without MongoDB
Navigate through the UI:
- View the login page styling
- Check the register form
- Inspect the responsive navigation
- Review the design system implementation

#### Option B: Connect MongoDB and Create Users

**Install MongoDB locally:**
```bash
# Windows (with Chocolatey):
choco install mongodb

# Or download from: https://www.mongodb.com/try/download/community
```

**Or use MongoDB Atlas (Free Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `server/.env`:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```

**Then restart the server** (Ctrl+C and run `npm run dev` again)

### 4. Create Your First User

Once MongoDB is connected:
1. Go to http://localhost:5173
2. Click "Register here"
3. Fill out the registration form:
   - Full Name: Your Name
   - Email: your@email.com
   - Password: YourPassword123
   - Ward: Example Ward
   - Stake: Example Stake
   - Organization: Relief Society (or any)
   - Role: Leader (to see all features)
4. Submit!

You'll be logged in and see the dashboard.

## 📋 Available Commands

### Development (Current):
```bash
npm run dev          # Run both frontend and backend (currently active)
```

### Individual Services:
```bash
# Frontend only
cd client
npm run dev

# Backend only
cd server
npm run dev
```

### Production Build:
```bash
cd client
npm run build       # Creates optimized production build

cd server
npm start          # Runs server in production mode
```

## 🎨 Design System

The app uses your specified design system:
- **Primary Blue:** #0077C8
- **Navy Blue:** #0A2240
- **Light Blue:** #E8F4F8
- **Font:** Roboto (thin/light weight)
- **Style:** Clean, minimalist, LDS.org-inspired

Check out the styling in `client/src/index.css` and `client/tailwind.config.js`.

## 📁 Key Files

### Configuration:
- `client/vite.config.js` - Vite configuration
- `client/tailwind.config.js` - Design system colors and styling
- `server/.env` - Environment variables (MongoDB, JWT secrets, email)

### Entry Points:
- `client/src/main.jsx` - Frontend app initialization
- `client/src/App.jsx` - Route configuration
- `server/src/server.js` - Backend server setup

### Core Features:
- `server/src/models/User.js` - User model with organizations and roles
- `server/src/models/Activity.js` - Activity model with budget and tasks
- `client/src/context/AuthContext.jsx` - Global auth state
- `client/src/services/api.js` - API client with token refresh

## 🔧 Environment Variables

**Server (.env):**
```env
# Already configured for local development:
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/activity-planner

# Security (change in production):
JWT_SECRET=dev_jwt_secret_change_in_production
JWT_REFRESH_SECRET=dev_refresh_secret_change_in_production

# Email (optional, for verification and password reset):
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

**Client (.env):**
```env
VITE_API_URL=http://localhost:5000/api
```

## 🐛 Common Issues

### "Cannot connect to MongoDB"
- Install MongoDB or use MongoDB Atlas
- Update `MONGODB_URI` in `server/.env`
- Restart server

### "Email transporter error"
- Expected without SMTP configuration
- App works fine, just can't send emails
- Configure EMAIL_* variables in `server/.env` to enable

### Port conflicts
- Frontend: Change in `client/vite.config.js` (default: 5173)
- Backend: Change in `server/.env` PORT variable (default: 5000)

## 📚 Next Steps

### Build Out Features:
1. **Activity Creation Wizard** - 6-step form for creating activities
2. **Activity Detail Page** - Show all activity information with tabs
3. **Budget Tracking** - Implement expense tracking and reports
4. **Calendar Views** - Month, week, day views for activities
5. **Task Management** - Assign and track tasks
6. **Analytics** - Charts and reports for leaders
7. **File Uploads** - Receipt and document uploads

### Enhance Authentication:
1. Email verification flow
2. Two-factor authentication
3. Password strength requirements
4. Session management

### Improve UI:
1. Add loading skeletons
2. Implement search and filters
3. Add sorting options
4. Build notification center
5. Create user profiles

## 💡 Tips

1. **Hot Reload:** Both frontend and backend auto-reload on changes
2. **React Query Devtools:** Available in browser (bottom-left icon)
3. **Inspect API Calls:** Check Network tab in browser devtools
4. **Database GUI:** Use MongoDB Compass to view/edit data
5. **VS Code Extensions:** Install ESLint and Tailwind CSS IntelliSense

## 📖 Documentation

- **README.md** - Comprehensive project documentation
- **IMPLEMENTATION_SUMMARY.md** - Detailed implementation overview
- **PRD (in your request)** - Full product requirements

## 🎓 Learning Resources

This project demonstrates:
- Modern React with hooks
- Vite for fast development
- Tailwind CSS utility-first styling
- RESTful API design
- JWT authentication
- MongoDB with Mongoose
- Protected routes
- Form validation
- Error handling

## ✨ What's Working

✅ Frontend Vite dev server
✅ Backend Express server  
✅ React Router with protected routes
✅ Tailwind CSS with custom design system
✅ Roboto font loaded
✅ Authentication context
✅ API service layer
✅ Login/Register pages
✅ Dashboard layout
✅ Navigation components
✅ JWT token refresh logic
✅ Password reset flow (UI)
✅ Email verification flow (UI)
✅ Responsive design
✅ Error handling
✅ Loading states

## 🚧 Ready to Build

The foundation is complete! All core infrastructure is in place. Now you can focus on building the specific features from your PRD:

- Activity creation wizard
- Budget management
- Calendar integration
- Task assignments
- Analytics dashboards
- File uploads
- And more!

---

**Current URL:** http://localhost:5173

**Happy coding! 🎉**
