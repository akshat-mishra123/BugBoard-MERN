# BugBoard – Bug & Issue Tracking System

A full-stack MERN application designed to help teams create, track, manage, and resolve software bugs and project issues.

BugBoard provides a centralized dashboard where users can monitor issue statistics, filter issues, update their status and priority, assign issues, and collaborate through comments.

## Features

### Dashboard
- Overview of total issues.
- Track Open, In Progress, Resolved, and Critical issues.
- Visual issue progress overview.
- Display recently updated issues.
- Quick access to create new issues.

### Issue Management
- Create new issues with title and description.
- Set priority: Low, Medium, High, or Critical.
- Set issue status.
- Assign issues to team members.
- Categorize issues.
- View detailed issue information.
- Edit and delete existing issues.

### Search and Filtering
- Search issues by keyword.
- Filter issues by status.
- Filter issues by priority.
- Combine filters to find specific issues.

### Comments
- Add comments to individual issues.
- View previous comments.
- Display comment authors and timestamps.

### Additional Features
- Form validation.
- API error handling and user feedback.
- Loading indicators.
- Responsive interface for desktop and mobile.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Development Tools**
- Git and GitHub
- VS Code
- Code0

## Project Structure

```text
BugBoard/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatCard.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Issues.jsx
│   │   │   ├── CreateIssue.jsx
│   │   │   └── IssueDetails.jsx
│   │   │
│   │   ├── services/
│   │   │   └── bugService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── bugController.js
│   │   └── commentController.js
│   │
│   ├── models/
│   │   ├── Bug.js
│   │   └── Comment.js
│   │
│   ├── routes/
│   │   ├── bugRoutes.js
│   │   └── commentRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd BugBoard
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd BugBoard/client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

Base URL: `http://localhost:5000/api`

### Bug APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/bugs` | Get all issues |
| GET | `/bugs?search=login` | Search issues |
| GET | `/bugs?status=Open` | Filter by status |
| GET | `/bugs?priority=High` | Filter by priority |
| GET | `/bugs/stats` | Get issue statistics |
| GET | `/bugs/:id` | Get issue by ID |
| POST | `/bugs` | Create an issue |
| PUT | `/bugs/:id` | Update an issue |
| DELETE | `/bugs/:id` | Delete an issue |

### Comment APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/bugs/:id/comments` | Get issue comments |
| POST | `/bugs/:id/comments` | Add a comment |

## Database Models

### Bug

Stores issue information:
- Title
- Description
- Priority
- Status
- Category
- Assignee
- Created and updated timestamps

### Comment

Stores discussion information:
- Bug ID
- Author
- Message
- Created and updated timestamps

Each comment is associated with a bug through its MongoDB ObjectId.

## Testing

The following functionality has been manually tested during development:

- Backend API endpoints.
- MongoDB issue creation and retrieval.
- Issue updates and deletion.
- Dashboard statistics.
- Search and filtering.
- Form validation.
- Comment creation and retrieval.
- Frontend and backend integration.
- Responsive layouts.

## Environment Variables and Security

- MongoDB credentials are stored in the backend `.env` file.
- Environment files and `node_modules` are excluded through `.gitignore`.
- Do not commit database credentials or other secrets to GitHub.

## Future Improvements

- User authentication and role-based access.
- Team management.
- File attachments for issues.
- Email notifications.
- Advanced reporting and analytics.
- Pagination for large issue lists.

## Author

Developed as a full-stack MERN project.

**Project:** BugBoard – Bug & Issue Tracking System
