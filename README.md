# ☀️ Full Stack Task Manager

A full-stack Task Manager application built to help users organize daily tasks, track progress, and stay productive.

## 🌐 Live Demo

**Live Application:** [http://16.176.206.3](http://16.176.206.3)

## 📸 Project Screenshots

### 1. Full Task Manager

![Full Task Manager](screenshots/full-task-manager.png)

### 2. Pending Tasks (To-Do)

![To-Do Tasks](screenshots/todo-tasks.png)

### 3. Completed Tasks

![Completed Tasks](screenshots/completed-tasks.png)

## ✨ Features

- Add new tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- View pending and completed tasks.
- Track task progress.
- Store tasks in MongoDB.
- Retain tasks after refreshing the page.
- Simple and clean pastel-themed user interface.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- CSS
- Axios

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB

### DevOps & Deployment
- Docker
- Docker Hub
- Nginx
- AWS EC2
- Ubuntu Linux
- Git and GitHub

## 🏗️ Application Architecture

The application follows a three-tier architecture:

1. **Frontend:** React.js application served using Nginx.
2. **Backend:** Node.js and Express.js REST API.
3. **Database:** MongoDB for storing task information.

Docker containers are used to run the application components, and the application is deployed on an AWS EC2 Ubuntu instance.

## 📁 Project Structure

```text
fullstack-app/
│
├── backend/
│   ├── models/
│   │   └── task.js
│   ├── routes/
│   ├── Dockerfile
│   ├── server.js
│   └── package.json
│
├── frontend-new/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── screenshots/
│   ├── full-task-manager.png
│   ├── todo-tasks.png
│   └── completed-tasks.png
│
├── .gitignore
└── README.md
```

## 💻 Running Locally

### 1. Clone the Repository

```bash
git clone https://github.com/Faseehathajudeen/fullstack-task-manager.git
```

### 2. Navigate to the Project

```bash
cd fullstack-task-manager
```

### 3. Start the Backend

```bash
cd backend
npm install
npm start
```

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend-new
npm install
npm start
```

Make sure MongoDB is running and the backend environment variables are configured before starting the backend.

## 🐳 Docker

The frontend and backend are containerized using Docker.

Docker images are available on Docker Hub:

- **Frontend:** [Docker Hub - Frontend](https://hub.docker.com/r/faseehathajudeen/fullstack-frontend)
- **Backend:** [Docker Hub - Backend](https://hub.docker.com/r/faseehathajudeen/fullstack-backend)

## ☁️ AWS Deployment

The application is deployed on an AWS EC2 Ubuntu instance.

Deployment includes:

- AWS EC2 for hosting.
- Ubuntu Linux as the operating system.
- Docker for containerization.
- Nginx for serving the frontend and routing API requests.
- MongoDB for persistent data storage.

**Live URL:** [http://16.176.206.3](http://16.176.206.3)

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack application using React and Node.js.
- Developing REST APIs using Express.js.
- Connecting an application to MongoDB.
- Containerizing applications using Docker.
- Managing Docker images using Docker Hub.
- Deploying a full-stack application on AWS EC2.
- Using Git and GitHub for version control.

## 👩‍💻 Author

**Faseeha Thajudeen**

[GitHub Profile](https://github.com/Faseehathajudeen)