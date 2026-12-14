# BugBoard – MERN Bug & Issue Tracking System

BugBoard is a full-stack bug and issue tracking application built using the MERN stack. It helps users create, manage, track, update, and resolve software issues through a simple and responsive dashboard.

The application provides issue management, priority and status tracking, search and filtering, comments, and dashboard statistics.

## 1. Features and Functionality

### Dashboard
- Displays total issues.
- Shows Open, In Progress, and Resolved issue counts.
- Displays critical issue statistics.
- Shows recently created issues.
- Provides a visual overview of issue priorities and progress.

### Issue Management
- Create new issues with title, description, priority, status, category, and assignee.
- View all reported issues.
- View individual issue details.
- Update issue information.
- Delete issues.

### Search and Filtering
- Search issues by title and description.
- Filter issues by status.
- Filter issues by priority.
- Combine search and filters to find specific issues.

### Comments
- Add comments to individual issues.
- View the comment history of an issue.
- Automatically remove associated comments when an issue is deleted.

### Validation and Error Handling
- Validate required fields.
- Validate issue status and priority.
- Handle invalid issue IDs.
- Display success and error messages.
- Provide loading feedback during operations.
- Handle missing issues and invalid API requests.

### Responsive Interface
- Responsive dashboard and issue pages.
- Mobile-friendly navigation sidebar.
- Responsive forms and tables.
- Layout adapts to different screen sizes.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Tailwind CSS | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| Axios | Frontend API communication |
| React Router DOM | Client-side routing |
| Lucide React | Icons |
| Git and GitHub | Version control and source code hosting |
| Code0 | AI-assisted development support |

## 3. Application Architecture

BugBoard follows a client-server architecture.

The React frontend communicates with the Express backend through REST API endpoints. The backend processes requests, validates input, interacts with MongoDB through Mongoose models, and returns JSON responses.

### Architecture Overview

```text
                 USER
                   |
                   v
          REACT FRONTEND
          (Vite + Tailwind)
                   |
                   v
             AXIOS API
                   |
                   v
          EXPRESS REST API
                   |
          -----------------
          |       |       |
          v       v       v
       Routes  Controllers
                   |
                   v
             MONGOOSE
                   |
                   v
              MONGODB
              (Atlas)
```

### Backend Structure

- **Config:** Database connection configuration.
- **Models:** Bug and Comment database schemas.
- **Controllers:** Business logic, validation, and API operations.
- **Routes:** REST API endpoint definitions.
- **server.js:** Express application setup and server startup.

### Frontend Structure

- **Components:** Reusable interface components such as Navbar, Sidebar, and StatCard.
- **Pages:** Dashboard, Issues, Create Issue, and Issue Details.
- **Services:** Axios-based API communication.
- **App.jsx:** Application routing and layout.
- **main.jsx:** React application entry point.

## 4. Project Structure

```text
BugBoard/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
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
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Setup and Installation

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/bugboard-mern.git
cd bugboard-mern
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

**Important:** Never commit your `.env` file or expose database credentials publicly.

### Step 4: Install frontend dependencies

Open another terminal from the project root:

```bash
cd client
npm install
```

## 6. Running the Application

The frontend and backend must run simultaneously in separate terminals.

### Start the backend

```bash
cd server
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Start the frontend

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

The application should now be available in your browser.

## 7. API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/bugs` | Get all issues |
| POST | `/bugs` | Create an issue |
| GET | `/bugs/stats` | Get dashboard statistics |
| GET | `/bugs/:id` | Get issue details |
| PUT | `/bugs/:id` | Update an issue |
| DELETE | `/bugs/:id` | Delete an issue |
| GET | `/bugs/:id/comments` | Get issue comments |
| POST | `/bugs/:id/comments` | Add a comment |

## 8. Screenshots and Demonstration

Add screenshots of the following application pages:

1. Dashboard – <img width="1918" height="1832" alt="Dashboard" src="https://github.com/user-attachments/assets/da6ae12d-1dbc-4b79-a4e0-288e46bfb51a" />

2. All Issues – <img width="1918" height="1050" alt="issues" src="https://github.com/user-attachments/assets/02c23cf5-5b29-4b84-a249-ce7a99766a29" />

3. Create Issue – <img width="1918" height="932" alt="createIssues" src="https://github.com/user-attachments/assets/877e234c-c784-41c1-823e-68326e2e8cc2" />

4. Issue Details and Comments – <img width="1159" height="688" alt="comments" src="https://github.com/user-attachments/assets/bc12ce2d-3cbd-4dd9-a422-8f24ea4fd230" />

5. Mobile Responsive View – <img width="370" height="1417" alt="mview" src="https://github.com/user-attachments/assets/73da0030-8a10-4370-8eff-eb8dbc327849" />




## 9. AI Development Experience – Code0

Code0 was included in the development workflow as an AI-assisted development tool.

The goal of using AI assistance was to improve development efficiency, understand implementation approaches, identify potential issues, and review code quality.

AI-generated suggestions were intended to be reviewed and independently verified before being accepted into the project.

### Specific Code0 Development Activities

Complete this section using actual Code0 interactions from your development process.

| No. | Development Task | Code0 Assistance | Independent Verification and Outcome |
|---|---|---|---|
| 1 | Backend validation and error handling | To be documented after actual use | To be documented |
| 2 | Frontend form validation and feedback | To be documented after actual use | To be documented |
| 3 | API integration and error handling | To be documented after actual use | To be documented |
| 4 | Search and filtering improvements | To be documented after actual use | To be documented |
| 5 | Responsive UI or code review | To be documented after actual use | To be documented |

The activities above are suggested areas to document, not claims that Code0 has already performed these tasks.

### My Learning and Experience

The development of BugBoard helped me understand how the frontend, backend, REST APIs, and database work together in a full-stack application.

It also provided practical experience with:

- Structuring a MERN application.
- Designing REST APIs.
- Connecting React components with backend services.
- Managing application state and user interactions.
- Validating user input.
- Debugging and testing application functionality.
- Using Git and GitHub for version control.

## 10. Testing

The following functionality was manually tested during development:

- Backend API operations.
- MongoDB issue creation and retrieval.
- Issue updating and deletion.
- Dashboard statistics.
- Search and filtering.
- Form validation.
- Comment creation and retrieval.
- Frontend and backend integration.
- Responsive layouts.

## 11. Future Improvements

- User authentication and role-based access.
- Assignment notifications.
- File attachments for issues.
- Advanced reporting and analytics.
- Pagination for large issue lists.
- Deployment with a live database.

## 12. Author

**Developed as a MERN Stack Software Development Assessment Project.**

GitHub: https://github.com/akshay-mishra123/bugboard-mern
