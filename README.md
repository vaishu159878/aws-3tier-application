# AWS 3-Tier Application | DevOps Project

A containerized 3-tier web application built using React, Node.js, PostgreSQL, Docker, Docker Compose, and Terraform. This project demonstrates application development, containerization, and AWS infrastructure provisioning.

## Project Overview

This project implements a task management application with three layers:

1. **Frontend:** React application built with Vite.
2. **Backend:** Node.js and Express REST API.
3. **Database:** PostgreSQL for persistent data storage.

Nginx acts as a reverse proxy between the frontend and backend.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 16 |
| Web Server | Nginx |
| Containers | Docker, Docker Compose |
| Cloud | AWS |
| Infrastructure as Code | Terraform |
| Version Control | Git, GitHub |

## Architecture

### Local Docker Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[Nginx Frontend]
    B --> C[React Application]
    B --> D[Node.js Express API]
    D --> E[(PostgreSQL Database)]
    F[Docker Compose] --> B
    F --> D
    F --> E
```

### AWS Infrastructure Foundation

```mermaid
flowchart TD
    A[Internet] --> B[Internet Gateway]
    B --> C[AWS VPC - 10.0.0.0/16]
    C --> D[Public Subnet - AZ 1]
    C --> E[Public Subnet - AZ 2]
    C --> F[Private Subnet - AZ 1]
    C --> G[Private Subnet - AZ 2]
    D --> H[Frontend Security Group]
    F --> I[Backend Security Group]
    G --> J[Database Security Group]
```

The AWS diagram represents the infrastructure foundation currently provisioned, not a completed EKS or RDS deployment.

## Features

- Create, read, update, and delete tasks.
- REST API built with Express.js.
- PostgreSQL data persistence.
- React frontend.
- Nginx reverse proxy.
- Dockerized application services.
- Multi-container orchestration using Docker Compose.
- AWS networking provisioned using Terraform.
- Security groups configured for tier-to-tier communication.

## Run Locally Using Docker Compose

### Prerequisites

- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/vaishu159878/aws-3tier-application.git
cd aws-3tier-application
```

### 2. Start the application

```bash
docker compose up -d --build
```

### 3. Verify running containers

```bash
docker compose ps
```

### 4. Access the application

Open:

http://localhost:8082

### 5. Check backend health

```bash
curl http://localhost:8082/api/health
```

Expected response:

```json
{
  "status": "healthy",
  "message": "Backend and database connected"
}
```

### 6. Stop the application

```bash
docker compose down
```

The named database volume is retained when using this command, so application data can persist between restarts.

## AWS Infrastructure Using Terraform

AWS infrastructure is provisioned in the Mumbai region (`ap-south-1`).

### Resources Created

- AWS VPC
- Internet Gateway
- Two public subnets
- Two private subnets
- Public and private route tables
- Route table associations
- Frontend security group
- Backend security group
- Database security group

### Terraform Commands

Run these commands from the `terraform` directory:

```bash
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
```

Review the plan before approving infrastructure changes.

View the outputs:

```bash
terraform output
```

**Important:** Configure AWS CLI credentials securely using a named profile. Never commit AWS credentials, `.tfstate` files, or secret variables to GitHub.

## Project Structure

```text
aws-3tier-application/
│
├── backend/
│   ├── Dockerfile
│   └── ...
│
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── ...
│
├── terraform/
│   ├── provider.tf
│   ├── variables.tf
│   ├── vpc.tf
│   ├── security_groups.tf
│   └── outputs.tf
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Current Project Status

| Component | Status |
|---|---|
| React frontend | Completed |
| Node.js backend | Completed |
| PostgreSQL integration | Completed |
| CRUD operations | Tested |
| Dockerfiles | Completed |
| Docker Compose | Completed |
| Nginx reverse proxy | Completed |
| AWS VPC | Provisioned |
| AWS Subnets and Routing | Provisioned |
| AWS Security Groups | Provisioned |
| Amazon EKS | Planned |
| Amazon RDS | Planned |
| CI/CD Pipeline | Planned |
| Monitoring and Logging | Planned |

## Future Enhancements

- Deploy the application on Amazon EKS.
- Integrate Amazon RDS for PostgreSQL.
- Implement CI/CD using GitHub Actions.
- Manage Kubernetes resources using Helm.
- Add monitoring and logging.
- Improve secrets management and infrastructure security.

## Learning Objectives

This project helps demonstrate practical knowledge of:

- Three-tier application architecture.
- REST API development.
- Docker image creation and containerization.
- Docker Compose orchestration.
- AWS networking fundamentals.
- Infrastructure as Code using Terraform.
- Git and GitHub workflows.
- Cloud and DevOps deployment practices.

## Author

**Vaishnavi Nalawade**

MCA Graduate | Aspiring Cloud / DevOps Engineer

GitHub: https://github.com/vaishu159878

Project Repository: https://github.com/vaishu159878/aws-3tier-application
