# AWS 3-Tier Application | End-to-End DevOps Project

A containerized 3-tier Task Management Application deployed on Amazon EKS using React, Node.js, PostgreSQL, Docker, Kubernetes, Terraform, and AWS services.

This project demonstrates application development, containerization, infrastructure provisioning, Kubernetes orchestration, persistent storage, and cloud deployment.

## Project Overview

The application consists of three layers:

1. **Frontend:** React application built with Vite and served through Nginx.
2. **Backend:** Node.js and Express REST API.
3. **Database:** PostgreSQL 16 for persistent data storage.

Nginx acts as a reverse proxy between the frontend and backend.

The application was deployed on Amazon EKS, with PostgreSQL using persistent AWS EBS gp3 storage.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 16 |
| Web Server | Nginx |
| Containers | Docker, Docker Compose |
| Container Registry | Amazon ECR |
| Orchestration | Kubernetes, Amazon EKS |
| Cloud | AWS |
| Infrastructure as Code | Terraform |
| Persistent Storage | AWS EBS gp3 |
| Version Control | Git, GitHub |

## Architecture

### 1. Local Docker Architecture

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

### 2. AWS EKS Application Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[Frontend Service]
    B --> C[React + Nginx Pod]
    C --> D[Backend Service]
    D --> E[Node.js + Express Pod]
    E --> F[PostgreSQL Headless Service]
    F --> G[PostgreSQL StatefulSet]
    G --> H[Persistent Volume Claim]
    H --> I[AWS EBS gp3 Volume]
    J[Amazon ECR] --> C
    J --> E
```

The application was accessed during testing using Kubernetes port forwarding. No public LoadBalancer was provisioned.

### 3. AWS Infrastructure

- Custom AWS VPC (`10.0.0.0/16`).
- Two public subnets and two private subnets.
- Internet Gateway and route tables.
- Security groups for frontend, backend, and database tiers.
- Amazon EKS cluster and managed worker node group.
- IAM roles and policies.
- EBS CSI driver for persistent storage.

AWS region: Mumbai (`ap-south-1`).

## Features

- Create, read, update, and delete tasks.
- REST API built with Express.js.
- PostgreSQL data persistence.
- React frontend.
- Nginx reverse proxy.
- Dockerized application services.
- Multi-container orchestration using Docker Compose.
- AWS infrastructure provisioned using Terraform.
- Kubernetes Deployments, Services, and StatefulSets.
- Persistent PostgreSQL storage using AWS EBS gp3.
- Kubernetes Secrets and ConfigMaps.
- Application health-check endpoint.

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

The named database volume is retained when using this command.

## AWS Infrastructure Using Terraform

AWS infrastructure was provisioned in the Mumbai region (`ap-south-1`).

### Resources Provisioned

- AWS VPC
- Internet Gateway
- Two public subnets
- Two private subnets
- Public and private route tables
- Route table associations
- Frontend security group
- Backend security group
- Database security group
- EKS cluster
- Managed EKS node group
- IAM roles and policies
- EBS CSI driver integration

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

View outputs:

```bash
terraform output
```

**Important:** The Terraform configuration can recreate AWS resources and incur charges. Review costs and resource status before applying it.

Configure AWS CLI credentials securely using a named profile. Never commit AWS credentials, `.tfstate` files, or secret variables to GitHub.

## Kubernetes Deployment

The application was deployed on Amazon EKS.

### Kubernetes Resources

| Component | Kubernetes Resource |
|---|---|
| Frontend | Deployment + ClusterIP Service |
| Backend | Deployment + ClusterIP Service |
| PostgreSQL | StatefulSet + Headless Service |
| Database Storage | 5 GiB gp3 Persistent Volume Claim |
| Database Credentials | Kubernetes Secret |
| Database Initialization | ConfigMap |
| Storage Provisioning | EBS CSI Driver |

### Deployment Verification

```bash
kubectl get nodes
kubectl get pods -A
kubectl get services
kubectl get pvc
kubectl get storageclass
```

### Access Application Through Port Forwarding

```bash
kubectl port-forward service/frontend 8082:80
```

Open:

http://localhost:8082

### Verify Application Health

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

### Verify Database Persistence

```bash
kubectl exec postgres-0 -- psql -U appuser -d threetier -c "SELECT * FROM tasks;"
```

The application was tested with CRUD operations, and database records were verified directly in PostgreSQL.

## Project Structure

```text
aws-3tier-application/
│
├── backend/
│   ├── Dockerfile
│   ├── schema.sql
│   └── src/
│       └── server.js
│
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── ...
│
├── k8s/
│   ├── postgres.yaml
│   ├── postgres-secret.yaml
│   ├── backend.yaml
│   ├── frontend.yaml
│   └── ...
│
├── terraform/
│   ├── providers.tf
│   ├── variables.tf
│   ├── vpc.tf
│   ├── security_groups.tf
│   ├── iam.tf
│   ├── eks.tf
│   └── ...
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

**Security:** The Kubernetes Secret manifest contains credentials and must not be committed to GitHub. The `.gitignore` file excludes secret manifests and Terraform state files.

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
| AWS VPC and networking | Provisioned |
| AWS Security Groups | Provisioned |
| Amazon EKS | Deployed and tested |
| EKS managed node group | Deployed |
| Amazon ECR | Images stored |
| EBS CSI driver | Configured |
| gp3 persistent storage | Configured and tested |
| Kubernetes application deployment | Completed |
| Backend-database connectivity | Verified |
| Database persistence | Verified |
| Amazon RDS | Future enhancement |
| CI/CD Pipeline | Future enhancement |
| Monitoring and Logging | Future enhancement |

## Future Enhancements

- Integrate Amazon RDS for PostgreSQL.
- Implement CI/CD using GitHub Actions.
- Manage Kubernetes resources using Helm.
- Add monitoring and logging using Prometheus and Grafana.
- Improve secrets management.
- Implement production-grade security and high availability.

## Learning Objectives

This project demonstrates practical knowledge of:

- Three-tier application architecture.
- REST API development.
- Docker image creation and containerization.
- Docker Compose orchestration.
- AWS networking fundamentals.
- Infrastructure as Code using Terraform.
- Amazon EKS and Kubernetes orchestration.
- Kubernetes Deployments, Services, StatefulSets, and ConfigMaps.
- Persistent storage using AWS EBS.
- Git and GitHub workflows.
- Cloud and DevOps deployment practices.

## Author

**Vaishnavi Nalawade**

MCA Graduate | Aspiring Cloud / DevOps Engineer

GitHub: https://github.com/vaishu159878

Project Repository: https://github.com/vaishu159878/aws-3tier-application
