\# ☀️ Full Stack Task Manager



A full-stack Task Manager application built to help users organize daily tasks, track progress, and stay productive.



\## 🌐 Live Demo



\*\*Live Application:\*\* http://16.176.206.3



\## 📸 Project Screenshots



\### 1. Full Task Manager



!\[Full Task Manager](screenshots/full-task-manager.png)



\### 2. Pending Tasks (To-Do)



!\[To-Do Tasks](screenshots/todo-tasks.png)



\### 3. Completed Tasks



!\[Completed Tasks](screenshots/completed-tasks.png)



\## ✨ Features



\- Add new tasks.

\- Delete tasks.

\- Mark tasks as completed or pending.

\- View pending and completed tasks.

\- Track task progress.

\- Store tasks in MongoDB.

\- Retain tasks after refreshing the page.

\- Simple and clean pastel-themed user interface.



\## 🛠️ Technologies Used



\### Frontend

\- React.js

\- JavaScript

\- CSS

\- Axios



\### Backend

\- Node.js

\- Express.js

\- REST API



\### Database

\- MongoDB



\### DevOps \& Deployment

\- Docker

\- Docker Hub

\- Nginx

\- AWS EC2

\- Ubuntu Linux

\- Git and GitHub



\## 🏗️ Application Architecture



The application follows a full-stack architecture:



1\. React provides the frontend user interface.

2\. Axios sends HTTP requests to the backend.

3\. Node.js and Express handle API requests.

4\. MongoDB stores task information.

5\. Docker containers package the application components.

6\. Nginx serves the frontend and proxies API requests.

7\. AWS EC2 hosts the deployed application.



\## 📁 Project Structure



```text

fullstack-task-manager/

│

├── backend/

│   ├── models/

│   │   └── task.js

│   ├── routes/

│   │   └── taskRoutes.js

│   ├── Dockerfile

│   ├── package.json

│   └── server.js

│

├── frontend-new/

│   ├── public/

│   ├── src/

│   │   ├── App.js

│   │   ├── App.css

│   │   ├── index.css

│   │   └── index.js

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



\## 🚀 Running Locally



\### Prerequisites



\- Node.js and npm

\- MongoDB

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/Faseehathajudeen/fullstack-task-manager.git

cd fullstack-task-manager

```



\### 2. Start the backend



```bash

cd backend

npm install

```



Configure your MongoDB connection using a local `.env` file.



Then run:



```bash

npm start

```



\### 3. Start the frontend



Open another terminal:



```bash

cd frontend-new

npm install

npm start

```



The frontend runs at:



http://localhost:3000



\## 🐳 Docker



The project includes separate Dockerfiles for the frontend and backend.



\### Docker Hub Images



\- \*\*Frontend:\*\* `faseehathajudeen/fullstack-frontend`

\- \*\*Backend:\*\* `faseehathajudeen/fullstack-backend`

\- \*\*MongoDB:\*\* `faseehathajudeen/mongodb`

\- \*\*Mongo Express:\*\* `faseehathajudeen/mongo-express`



\## ☁️ AWS Deployment



The application was deployed on an AWS EC2 Ubuntu instance using Docker containers.



Deployment components:



\- AWS EC2

\- Docker containers

\- MongoDB persistent volume

\- Docker network

\- Nginx reverse proxy



\## 🎯 Learning Outcomes



Through this project, I gained practical experience with:



\- Building a full-stack web application.

\- Developing REST APIs.

\- Connecting React with a Node.js backend.

\- Working with MongoDB.

\- Containerizing applications using Docker.

\- Managing Docker images using Docker Hub.

\- Deploying applications on AWS EC2.

\- Using Git and GitHub for version control.



\## 👩‍💻 Author



\*\*Faseeha Thajudeen\*\*



GitHub: \[Faseehathajudeen](https://github.com/Faseehathajudeen)



\---



⭐ If you find this project interesting, feel free to explore the repository!

