# Employee Management System

A full-stack Employee Management System built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application provides separate dashboards and functionalities for Admins, Managers, and Employees to manage employee requests, tasks, and work progress.

## Features

### Authentication & Authorization
- User registration and login.
- JWT-based authentication using HTTP-only cookies.
- Password hashing using bcrypt.
- Role-based access control for Admin, Manager, and Employee.
- Protected routes on both frontend and backend.
- Logout functionality.

### Employee Dashboard
- View personal profile and work role.
- Update work role (Programmer, Designer, Animator).
- Submit leave requests with request type and date range.
- View request status (Pending, Accepted, Rejected).
- Edit or delete pending requests.
- View assigned tasks and update task progress.
- Participate in task discussions through comments.

### Manager Dashboard
- View employee leave requests.
- Search requests by employee name.
- Filter requests by status.
- Paginated request listing.
- Accept or reject employee requests.
- Create, edit, and delete tasks.
- Monitor employee task progress and performance.

### Admin Dashboard
- View employee and manager information.
- Monitor total and status-wise employee requests.
- View task statistics (Total, Pending, Completed).
- Track overall task completion percentage.
- View top-performing employees based on task scores.
- Filter employee information by work role.

### Task Management
- Create and manage tasks.
- Define task titles, descriptions, work categories, and targets.
- Track task status (Pending, Completed).
- Add comments to tasks.
- Edit and delete personal comments.
- Maintain employee performance scores based on tasks.

## Tech Stack

**Frontend**
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- React Circular Progressbar
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Joi
- Cookie Parser
- CORS

## Project Structure

```text
Employee-Management/
│
├── Backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL

cd Employee-Management
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:

```env
JWT_KEY=your_secret_key
```

Create `config/development.json`:

```json
{
  "MONGODB_URI": "your_mongodb_connection_string"
}
```

The application connects to the `EmployeeManage` database.

Start the backend server:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd Frontend
npm install
```

Create a `.env.development` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## Application Roles

| Role | Main Responsibilities |
|---|---|
| Admin | Employee management, overall statistics and performance monitoring |
| Manager | Request approvals, task creation and employee progress monitoring |
| Employee | Profile management, leave requests and task participation |

## Learning Outcomes

This project helped me gain practical experience with:

- Building RESTful APIs using Express.js.
- Implementing JWT authentication and role-based authorization.
- Designing MongoDB schemas and relationships using Mongoose.
- Working with MongoDB references and population.
- Implementing CRUD operations and server-side filtering.
- Managing application state using React Context API and hooks.
- Integrating frontend and backend using Axios.
- Handling authentication cookies and protected routes.
- Implementing pagination, validation, and application-level business logic.

## Future Improvements

- Automated backend testing.
- API documentation using Swagger.
- Improved reporting and analytics.
- Real-time notifications.
- Further performance and security improvements.

## Author

**Kirtan Saini**

MERN Stack Developer

[GitHub](https://github.com/krishsunny9876-sudo) | [LinkedIn](https://www.linkedin.com/in/kirtan-saini-921432336/)