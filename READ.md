# AWS Three-Tier Task Manager

A full-stack task management application built using React, FastAPI, PostgreSQL, Docker and Nginx. The project demonstrates containerization, service communication, database persistence and cloud deployment architecture.

## Architecture

### Local Development

- **Frontend:** React application served using Nginx.
- **Backend:** FastAPI REST API.
- **Database:** PostgreSQL.
- **Containerization:** Docker.
- **Orchestration:** Docker Compose.
- **Reverse Proxy:** Nginx.

### Planned AWS Architecture

- Amazon S3 + CloudFront — Frontend hosting and content delivery.
- Amazon EC2 — Backend hosting.
- Amazon RDS — Managed PostgreSQL database.

## Technologies Used

- React
- JavaScript
- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Docker
- Docker Compose
- Nginx
- AWS

## Project Features

- Create tasks.
- View all tasks.
- Update task completion status.
- Delete tasks.
- Persistent database storage.
- REST API integration.
- Containerized frontend, backend and database.

## Local Setup

### Prerequisites

- Docker
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/rmuh57350-hue/aws-3-tier-task-manager.git
cd aws-3-tier-task-manager
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
POSTGRES_DB=taskflow
POSTGRES_USER=taskflow_user
POSTGRES_PASSWORD=your_strong_password
```

### 3. Start the application

```bash
docker compose up -d --build
```

### 4. Access the application

| Service | URL |
|---|---|
| Frontend | http://localhost:3002 |
| Backend API | http://localhost:8001 |
| API Documentation | http://localhost:8001/docs |
| PostgreSQL | localhost:5433 |

## Docker Commands

Start services:

```bash
docker compose up -d
```

View running services:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs
```

Stop services:

```bash
docker compose down
```

Stop services without deleting database data. Do not use `-v` unless you intentionally want to delete the named volume.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
|
