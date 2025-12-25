# Activity Planner

A comprehensive web application for planning, organizing, and managing church activities across various auxiliary organizations.

## Features

- 🔐 **User Authentication** - Secure registration, login, and role-based access
- 📊 **Dashboard** - Personalized views for members and leaders
- 📅 **Activity Management** - Create, edit, and track activities with detailed planning tools
- 💰 **Budget Tracking** - Comprehensive budget management and expense tracking
- 👥 **Committee Management** - Assign roles and tasks to committee members
- 📈 **Analytics & Reporting** - Data-driven insights for leaders
- 🗓️ **Calendar Integration** - Visual calendar with multi-view options
- 🔔 **Notifications** - Stay updated with activity changes and assignments
- 🤝 **Collaboration** - Real-time sharing and commenting

## Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Query** - Server state management
- **React Hook Form** - Form handling and validation
- **Lucide React** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Nodemailer** - Email service

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB 6+ (local or MongoDB Atlas)
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd planner
```

2. Install dependencies:
```bash
npm run install:all
```

3. Create environment files:

**Server (.env in /server):**
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/activity-planner
JWT_SECRET=your_jwt_secret_key_change_this
JWT_REFRESH_SECRET=your_refresh_secret_key_change_this
JWT_EXPIRE=24h
JWT_REFRESH_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=Activity Planner <noreply@activityplanner.com>
CLIENT_URL=http://localhost:5173
```

**Client (.env in /client):**
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development servers:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
planner/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── assets/        # Images, fonts
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── hooks/         # Custom hooks
│   │   ├── context/       # React context
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Root component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── controllers/   # Route controllers
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── utils/         # Utility functions
│   │   └── server.js      # Entry point
│   └── package.json
└── package.json            # Root package.json

```

## Design System

### Color Palette
- Primary Blue: `#0077C8`
- Navy Blue: `#0A2240`
- Light Blue: `#E8F4F8`
- Success Green: `#059669`
- Warning Amber: `#D97706`
- Error Red: `#DC2626`

### Typography
- Font Family: Roboto (Light/Thin weight)
- Heading scale: 36px, 30px, 24px, 20px, 18px
- Body: 16px Regular, 14px Small

### Spacing
Based on 4px increments: 4, 8, 12, 16, 24, 32, 48, 64px

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password
- `GET /api/auth/verify-email/:token` - Verify email

### Activities
- `GET /api/activities` - Get all activities
- `GET /api/activities/:id` - Get activity by ID
- `POST /api/activities` - Create new activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity
- `POST /api/activities/:id/approve` - Approve activity (leader)
- `POST /api/activities/:id/duplicate` - Duplicate activity

### Budgets
- `GET /api/budgets` - Get budget overview
- `GET /api/budgets/organization/:orgId` - Get organization budget
- `POST /api/budgets/expense` - Add expense
- `PUT /api/budgets/expense/:id` - Update expense
- `DELETE /api/budgets/expense/:id` - Delete expense
- `GET /api/budgets/reports` - Generate budget reports

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (leader)
- `PUT /api/users/:id/role` - Update user role (admin)

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for church communities**
