# Docker DevOps Assignment

## Objective
Containerize a full-stack application using Node.js, Express, Flask, Docker and Docker Compose.

## Technologies Used
- Node.js
- Express.js
- Python
- Flask
- Docker
- Docker Compose

## Project Structure
- frontend/: Node.js Express application
- backend/: Flask application
- docker-compose.yaml: Connects both services
- Dockerfiles: Build both Docker images

## Build Instructions

Build images:
docker compose build

Start containers:
docker compose up -d

Check containers:
docker ps

## Application URLs
Frontend: http://localhost:3000
Backend: http://localhost:5000

## Stop Containers
docker compose down

## Docker Hub

Frontend: https://hub.docker.com/r/shivamtalim16/docker-frontend

Backend: https://hub.docker.com/r/shivamtalim16/docker-backend

## GitHub
https://github.com/shivamtalim498-del/-Docker_Shivam
