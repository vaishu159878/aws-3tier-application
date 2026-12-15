# AWS 3-Tier Application – My DevOps Project

## About the Project

This is my hands-on DevOps project where I built and deployed a three-tier Task Management Application using React, Node.js, PostgreSQL, Docker, Kubernetes, Terraform, and AWS.

I created this project to improve my practical knowledge of DevOps tools and understand how applications are developed, containerized, deployed, and managed.

While working on this project, I got hands-on experience with Docker, Kubernetes, AWS, Terraform, GitHub Actions, and CI/CD.

**Note:** I previously deployed and tested this application on AWS EKS. Later, I deleted the AWS infrastructure to avoid ongoing costs. I continue practising and improving the project locally using Docker Compose and Kind.

## Application Overview

The application has three main components:

1. **Frontend:** React application built using Vite.
2. **Backend:** Node.js and Express.js REST API.
3. **Database:** PostgreSQL 16.

Nginx is used as a reverse proxy between the frontend and backend.

The application supports basic task management operations such as creating, viewing, updating, and deleting tasks.

## Technologies I Used

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Web Server | Nginx |
| Containerization | Docker |
| Container Management | Docker Compose |
| CI/CD | GitHub Actions |
| Cloud Platform | AWS |
| Container Registry | Amazon ECR (previously used) |
| Orchestration | Kubernetes, Amazon EKS, Kind |
| Infrastructure as Code | Terraform |
| Autoscaling | Kubernetes HPA |
| Version Control | Git, GitHub |

## Application Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[Nginx Reverse Proxy]
    B --> C[React Frontend]
    B --> D[Node.js Express Backend]
    D --> E[(PostgreSQL Database)]
```

## What I Implemented

During this project, I worked on the following tasks:

- Created Dockerfiles for the frontend and backend.
- Used Docker Compose to run the application with multiple containers.
- Configured Nginx as a reverse proxy.
- Created Kubernetes Deployments and Services.
- Deployed PostgreSQL using a StatefulSet.
- Used ConfigMaps and Secrets for Kubernetes configuration.
- Configured persistent storage using AWS EBS gp3 during the EKS deployment.
- Created AWS infrastructure using Terraform.
- Worked with GitHub Actions for automated testing and Docker image builds.
- Used AWS IAM OIDC authentication during the original AWS deployment.
- Implemented Kubernetes Horizontal Pod Autoscaling and tested it locally.

## GitHub Actions and CI/CD

I used GitHub Actions to automate the testing and build process of my application.

I created a workflow file at:

`.github/workflows/ci.yml`

### What my workflow does

### What my current workflow does

My current workflow contains three jobs:

| Job | Description |
|---|---|
| Backend Tests | Installs backend dependencies and runs `npm test`. |
| Frontend Lint and Build | Runs ESLint and builds the React application. |
| Docker Build | Builds Docker images for the frontend and backend. |

### Previous AWS Deployment

In the earlier version of this project, I also configured a GitHub Actions job to push Docker images to Amazon ECR and deploy the application to Amazon EKS.

That AWS deployment workflow was used when my AWS infrastructure was active. I later removed the AWS resources to avoid ongoing costs. The current workflow focuses on CI and local development.

### AWS Integration

During my AWS deployment, I configured GitHub Actions to:

- Authenticate with AWS using IAM OIDC.
- Push Docker images to Amazon ECR.
- Update Kubernetes deployments on Amazon EKS.
- Create Kubernetes database secrets using GitHub repository secrets.
- Verify deployment status using `kubectl`.

I also used a self-hosted Windows runner for the EKS deployment job.

**Current status:** The AWS IAM role, OIDC provider, ECR repositories, and EKS infrastructure were deleted after completing the deployment and testing. Therefore, the AWS publishing and deployment jobs are retained as historical project configuration but are not currently operational.

I am continuing to practise and improve the CI workflow without depending on active AWS infrastructure.

## AWS Infrastructure Using Terraform

I used Terraform to create the AWS infrastructure in the Mumbai region (`ap-south-1`).

The resources included:

- VPC.
- Internet Gateway.
- Two public subnets.
- Two private subnets.
- Route tables.
- Security groups.
- Amazon EKS cluster.
- Managed node group.
- IAM roles and policies.
- EBS CSI driver integration.

I successfully deployed and tested the application on EKS.

After completing the deployment and testing, I destroyed the AWS infrastructure to avoid unnecessary charges.

The Terraform configuration files are still available in this repository for learning and future practice.

**Important:** Running `terraform apply` can create billable AWS resources. Always check the Terraform plan and AWS costs before applying.

## Kubernetes Deployment

I used Kubernetes to deploy and manage the application.

During my AWS deployment, I worked with:

| Component | Kubernetes Resource |
|---|---|
| Frontend | Deployment and Service |
| Backend | Deployment and Service |
| PostgreSQL | StatefulSet and Headless Service |
| Database credentials | Secret |
| Database initialization | ConfigMap |
| Persistent storage | PVC using AWS EBS gp3 |

I also practised checking pods, services, deployments, storage classes, and persistent volume claims using `kubectl`.

The original EKS environment has been deleted. I now use a local Kind cluster to continue practising Kubernetes.

## Horizontal Pod Autoscaling (HPA)

As part of improving my Kubernetes knowledge, I implemented Horizontal Pod Autoscaling for the backend application.

HPA automatically adjusts the number of backend pods based on CPU utilization.

### HPA Configuration

| Setting | Value |
|---|---|
| API Version | autoscaling/v2 |
| Metric | CPU utilization |
| CPU Target | 60% |
| Minimum Replicas | 2 |
| Maximum Replicas | 5 |

I also added CPU and memory requests and limits to the backend Deployment.

### HPA Testing

To test autoscaling, I created a temporary load-generator pod inside my Kind cluster.

I sent 3,000 HTTP requests to the backend API and observed the HPA behaviour.

**My test results:**

| Test | Result |
|---|---|
| Initial backend replicas | 2 |
| CPU utilization observed | 106% |
| Configured CPU target | 60% |
| Backend scaling | 2 to 4 replicas |
| CPU after load test | 0–1% |
| Final backend replicas | 2 |
| Final pod status | 2/2 Running |

The HPA increased the number of backend pods when CPU utilization went above the configured target. After the load test finished and CPU utilization decreased, it scaled the backend back to two replicas.

I verified this using:

```bash
kubectl get hpa
kubectl describe hpa backend-hpa
kubectl get pods -l app=backend
kubectl top pods
```

This implementation and testing were done locally using Kind, not on the currently deleted AWS EKS cluster.

### Local Kubernetes Files

- `k8s/backend-local.yaml` – Backend Deployment and Service for Kind.
- `k8s/postgres-local.yaml` – PostgreSQL StatefulSet for Kind.
- `k8s/backend-hpa.yaml` – HPA configuration.

## Run the Application Locally

### Requirements

- Docker Desktop
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/vaishu159878/aws-3tier-application.git
cd aws-3tier-application
```

### Step 2: Start the application

```bash
docker compose up -d --build
```

### Step 3: Check containers

```bash
docker compose ps
```

### Step 4: Open the application

```text
http://localhost:8082
```

### Step 5: Check backend health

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

### Step 6: Stop the containers

```bash
docker compose down
```

The named database volume is retained when using this command.

## Project Structure

```text
aws-3tier-application/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── aws-iam/
│
├── backend/
│   ├── Dockerfile
│   ├── schema.sql
│   ├── src/
│   └── tests/
│
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── src/
│
├── k8s/
│   ├── backend.yaml
│   ├── backend-hpa.yaml
│   ├── backend-local.yaml
│   ├── postgres-local.yaml
│   └── other Kubernetes manifests
│
├── terraform/
│   ├── providers.tf
│   ├── variables.tf
│   ├── vpc.tf
│   ├── security_groups.tf
│   ├── iam.tf
│   └── eks.tf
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
| PostgreSQL integration | Tested |
| CRUD operations | Tested |
| Docker | Practised and tested |
| Docker Compose | Tested |
| Nginx | Configured and tested |
| Terraform | AWS infrastructure created and destroyed |
| Amazon EKS | Previously deployed and tested |
| Amazon ECR | Previously used; repositories deleted |
| GitHub Actions | CI workflow implemented |
| AWS OIDC | Previously configured; resources deleted |
| Kubernetes | Practised on EKS and Kind |
| Kubernetes HPA | Implemented and tested locally |
| HPA scale-up and scale-down | Verified on Kind |

## What I Learned

While working on this project, I got practical experience with:

- Building and running Docker containers.
- Using Docker Compose for multiple services.
- Understanding Kubernetes Deployments, Services, and StatefulSets.
- Working with Kubernetes ConfigMaps, Secrets, and PVCs.
- Creating AWS infrastructure using Terraform.
- Deploying applications on Amazon EKS.
- Creating CI workflows using GitHub Actions.
- Understanding AWS IAM and OIDC authentication.
- Implementing Kubernetes Horizontal Pod Autoscaling.
- Testing application behaviour under load.
- Understanding the importance of AWS cost management.

I also faced and solved different configuration and deployment issues during this project, which helped me understand these tools better.

## Future Improvements

I would like to continue improving this project by:

- Learning and implementing Helm charts.
- Practising Argo CD and GitOps.
- Improving Prometheus and Grafana monitoring.
- Adding better application security.
- Improving CI/CD automation.
- Learning more about production Kubernetes deployments.

## About Me

**Vaishnavi Nalawade**

MCA Graduate | Aspiring Cloud / DevOps Engineer

GitHub: https://github.com/vaishu159878

Project Repository: https://github.com/vaishu159878/aws-3tier-application