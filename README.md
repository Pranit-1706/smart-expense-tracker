# 💰 Smart Expense Tracker

A comprehensive personal finance management application built with Next.js 16, TypeScript, and MongoDB. Track your expenses, manage recurring payments, organize transactions into groups, and gain insights into your spending patterns with beautiful analytics.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green?style=flat-square&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwind-css)

## ✨ Features

### 🔐 Secure Authentication
- JWT-based authentication with HTTP-only cookies
- Password hashing with bcryptjs
- Protected routes with middleware
- 24-hour session management

### 💸 Expense Management
- **Add & Edit Expenses**: Track completed payments with title, amount, category, and date
- **Smart Categorization**: 9 predefined categories (Food, Transportation, Shopping, etc.)
- **Monthly Grouping**: Expenses automatically organized by month with totals
- **Intelligent Sorting**: Primary by payment date, secondary by last modified timestamp

### 📅 Upcoming Payments
- **Schedule Future Payments**: Set due dates for upcoming bills
- **Recurring Payments**: Automatically create next month's payment when marked complete
- **Quick Actions**: Mark as completed with custom payment date
- **Dashboard Preview**: See your next 5 upcoming payments at a glance

### 🏷️ Group Management
- **Flexible Organization**: Create custom groups (Trips, Office, Personal, etc.)
- **Smart Filtering**: Filter entire dashboard by selected group
- **Real-time Totals**: See spending totals per group (completed expenses only)
- **Transaction Counts**: Track all transactions including pending payments
- **Ungrouped Category**: Easily identify unassigned expenses

### 📊 Analytics Dashboard
- **Monthly Spending Summary**: Current month total at a glance
- **6-Month Trend Chart**: Interactive bar chart showing spending patterns
- **Category Breakdown**: Pie chart with percentage distribution
- **Detailed Reports**: Month-by-month analysis with category-wise breakdown
- **Interactive Visualizations**: Hover to see exact amounts

### 🌏 Localization
- **IST Timezone Support**: Accurate date handling for Indian users (UTC+5:30)
- **INR Currency**: Indian Rupees (₹) with proper formatting
- **Number Formatting**: Comma-separated thousands for readability

### 🎨 Modern UI/UX
- **Dark Theme**: Easy on the eyes for extended use
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Smooth Animations**: 200ms transitions for polished interactions
- **Matte Design**: Clean, professional look without glossy effects
- **Visual Indicators**: Badges for recurring payments and group assignments

## 🚀 Quick Start

### Prerequisites

- Node.js 20.9.0 or higher
- MongoDB database (local or cloud)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd smart-expense-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/expense-tracker
   # OR use MongoDB Atlas
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker
   
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
smart-expense-tracker/
├── app/
│   ├── api/                    # API routes
│   │   ├── expenses/          # Expense CRUD operations
│   │   ├── groups/            # Group management
│   │   ├── login/             # Authentication
│   │   ├── logout/            # Session termination
│   │   └── signup/            # User registration
│   ├── dashboard/             # Main dashboard page
│   ├── login/                 # Login page
│   ├── signup/                # Signup page
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Landing page (redirects to login)
├── components/                 # Reusable React components
│   ├── AnalyticsCard.tsx      # Monthly spending summary
│   ├── AnalyticsModal.tsx     # Detailed analytics view
│   ├── ExpenseList.tsx        # Monthly grouped expense list
│   ├── ExpenseModal.tsx       # Add/Edit expense form
│   ├── FormCard.tsx           # Auth form container
│   ├── GroupModal.tsx         # Create group dialog
│   ├── GroupsSidebar.tsx      # Group navigation
│   ├── InputBox.tsx           # Reusable input field
│   ├── MarkAsCompletedModal.tsx  # Payment completion dialog
│   ├── PrimaryButton.tsx      # Main action button
│   ├── UpcomingPayments.tsx   # Next 5 payments preview
│   └── UpcomingPaymentsModal.tsx # All upcoming payments
├── lib/
│   └── db.ts                  # MongoDB connection
├── models/                     # Mongoose schemas
│   ├── Expense.ts             # Expense model
│   ├── Group.ts               # Group model
│   └── User.ts                # User model
├── utils/
│   └── auth.ts                # JWT utilities
├── middleware.ts              # Route protection
├── .env.local                 # Environment variables (create this)
├── package.json               # Dependencies
└── tsconfig.json              # TypeScript config
```

## 🗄️ Database Schema

### User
```typescript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Expense
```typescript
{
  userId: ObjectId,
  title: String,
  amount: Number,
  category: String,
  date: Date,              // Payment date (for completed)
  dueDate: Date,           // Due date (for pending)
  status: 'completed' | 'pending',
  isRecurring: Boolean,
  group: String,           // Optional group name
  createdAt: Date,
  updatedAt: Date
}
```

### Group
```typescript
{
  userId: ObjectId,
  name: String (unique per user),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### Authentication
- `POST /api/signup` - Create new user account
- `POST /api/login` - Authenticate and create session
- `POST /api/logout` - Clear authentication token

### Expenses
- `GET /api/expenses` - Fetch all user expenses
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/[id]` - Update expense
- `DELETE /api/expenses/[id]` - Delete expense

### Groups
- `GET /api/groups` - Fetch all user groups
- `POST /api/groups` - Create new group

## 🎨 Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **Recharts** - Data visualization
- **Axios** - HTTP client

### Backend
- **Next.js API Routes** - Serverless functions
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB

### Authentication & Security
- **JWT (Jose)** - Token-based auth
- **bcryptjs** - Password hashing
- **HTTP-only cookies** - Secure token storage

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/expense-tracker` |
| `JWT_SECRET` | Secret key for JWT signing | `your-secret-key-min-32-chars` |

## 🚢 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `MONGODB_URI`
     - `JWT_SECRET`
   - Deploy!

3. **Set up MongoDB Atlas** (if not using local MongoDB)
   - Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create a cluster
   - Get connection string
   - Add to Vercel environment variables

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- **Netlify**: Use `next export` for static export
- **Railway**: Supports Next.js out of the box
- **AWS Amplify**: Full Next.js support
- **DigitalOcean App Platform**: Node.js support

## 📱 Usage Guide

### Getting Started

1. **Sign Up**: Create an account with name, email, and password
2. **Log In**: Access your dashboard with your credentials

### Managing Expenses

1. **Add Expense**: Click "Add Expense" button
   - Enter title, amount, category
   - Select payment date (max: today)
   - Optionally assign to a group
   - Click "Add"

2. **Edit Expense**: Click "Edit" on any expense
   - Modify any field
   - Change group assignment
   - Click "Update"

3. **Delete Expense**: Click "Delete" to remove

### Managing Upcoming Payments

1. **Add Payment**: Click "Add Payment" in Upcoming Payments section
   - Enter details
   - Set due date (min: tomorrow)
   - Check "Recurring" if it repeats monthly
   - Optionally assign to a group

2. **Mark as Completed**: Click "Mark as Completed"
   - Select actual payment date
   - If recurring, next month's payment is auto-created

### Using Groups

1. **Create Group**: Click "+ New Group" in sidebar
   - Enter group name
   - Click "Create"

2. **Filter by Group**: Click any group in sidebar
   - Dashboard shows only that group's expenses
   - Analytics calculate only group spending

3. **Assign to Group**: When adding/editing expenses
   - Select group from dropdown
   - Or choose "No Group"

### Viewing Analytics

1. **Quick View**: See current month total in Analytics card
2. **Detailed View**: Click "View Details"
   - Select any month from dropdown
   - View category breakdown pie chart
   - See detailed cost table

## 🎯 Key Features Explained

### Smart Sorting
Expenses are sorted by:
1. **Payment date** (newest first)
2. **Last modified time** (most recent first)

This ensures newly added or recently completed expenses appear at the top.

### Group Totals
- **Spending totals**: Only completed expenses count
- **Transaction counts**: All expenses (completed + pending) are counted
- This prevents upcoming payments from inflating your spending totals

### Recurring Payments
When you mark a recurring payment as completed:
1. Current payment moves to Expense Manager with selected date
2. New payment is automatically created for next month
3. All details (title, amount, category, group) are preserved

### IST Timezone
All date operations use IST (UTC+5:30) to ensure:
- Accurate date selection
- Correct "today" and "tomorrow" calculations
- No timezone-related bugs

## 🐛 Troubleshooting

### MongoDB Connection Issues
```
Error: MongooseServerSelectionError
```
**Solution**: Check your `MONGODB_URI` in `.env.local`
- Ensure MongoDB is running (if local)
- Verify connection string format
- Check network access in MongoDB Atlas

### JWT Token Errors
```
Error: Invalid token
```
**Solution**: 
- Clear browser cookies
- Check `JWT_SECRET` is set in `.env.local`
- Log out and log in again

### Build Errors
```
Error: Cannot find module
```
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Date Issues
If dates appear incorrect:
- Verify your system timezone
- Check browser timezone settings
- The app uses IST (UTC+5:30) by default

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

