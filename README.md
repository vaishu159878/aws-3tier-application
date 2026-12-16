# AWS 3-Tier Application – DevOps Project

A hands-on DevOps project demonstrating application development, containerization, Kubernetes orchestration, AWS infrastructure provisioning, CI automation, and Docker image security.

## About the Project

This is my hands-on DevOps project where I built and deployed a three-tier Task Management Application using React, Node.js, PostgreSQL, Docker, Kubernetes, Terraform, and AWS.

I created this project to strengthen my practical knowledge of DevOps tools and understand how applications are developed, containerized, deployed, monitored, and managed.

Throughout this project, I gained hands-on experience with Docker, Kubernetes, AWS, Terraform, GitHub Actions, CI/CD, and container security.

**AWS deployment status:** I previously deployed and tested this application on Amazon EKS. After completing the deployment and testing, I deleted the AWS infrastructure to avoid ongoing costs. I continue practising and improving the project locally using Docker Compose and Kind.

## Application Overview

The application consists of three main components:

1. **Frontend:** React application built using Vite.
2. **Backend:** Node.js and Express.js REST API.
3. **Database:** PostgreSQL 16.

Nginx is configured as a reverse proxy between the frontend and backend.

The application supports CRUD (Create, Read, Update, Delete) operations for task management.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 16 |
| Web Server | Nginx |
| Containerization | Docker |
| Container Management | Docker Compose |
| CI/CD | GitHub Actions |
| Security Scanning | Trivy |
| Cloud Platform | AWS |
| Container Registry | Amazon ECR (previously used) |
| Container Orchestration | Kubernetes, Amazon EKS, Kind |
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

- Created Dockerfiles for the frontend and backend.
- Used Docker Compose to run multiple application containers.
- Configured Nginx as a reverse proxy.
- Created Kubernetes Deployments and Services.
- Deployed PostgreSQL using a StatefulSet.
- Used ConfigMaps and Secrets for Kubernetes configuration.
- Configured persistent storage using AWS EBS gp3 during the EKS deployment.
- Provisioned AWS infrastructure using Terraform.
- Implemented GitHub Actions for automated testing and Docker image builds.
- Used AWS IAM OIDC authentication during the original AWS deployment.
- Implemented Kubernetes Horizontal Pod Autoscaling and tested it locally.
- Used Trivy to scan and improve Docker image security.

## GitHub Actions – CI Pipeline

I implemented a GitHub Actions workflow to automate the testing, validation, Docker image building, and security scanning processes.

Workflow file:

`.github/workflows/ci.yml`

### Current CI Pipeline

My current workflow contains four jobs:

| Job | Description |
|---|---|
| Backend Tests | Installs backend dependencies and runs automated tests using `npm test`. |
| Frontend Lint and Build | Runs ESLint and builds the React application. |
| Build Docker Images | Builds Docker images for the frontend and backend. |
| Trivy Security Scan | Scans both Docker images for known vulnerabilities. |

### CI Pipeline Flow

```mermaid
flowchart TD
    A[Push Code to GitHub] --> B[Backend Tests]
    A --> C[Frontend Lint and Build]
    B --> D[Build Docker Images]
    C --> D
    D --> E[Trivy Security Scan]
    E --> F[CI Pipeline Completed]
```

### Latest GitHub Actions Result

My latest GitHub Actions workflow run completed successfully.

| Job | Result |
|---|---|
| Backend Tests | Passed |
| Frontend Lint and Build | Passed |
| Build Docker Images | Passed |
| Trivy Security Scan | Passed |

**Workflow run:** #17

**Total duration:** 1 minute 49 seconds.

All four jobs completed successfully.

### Previous AWS Deployment Automation

During the earlier AWS deployment, I also configured GitHub Actions to:

- Authenticate with AWS using IAM OIDC.
- Push Docker images to Amazon ECR.
- Update Kubernetes deployments on Amazon EKS.
- Create Kubernetes database secrets using GitHub repository secrets.
- Verify deployment status using `kubectl`.

I used a self-hosted Windows runner for the EKS deployment job.

**Current status:** The AWS IAM role, OIDC provider, ECR repositories, and EKS infrastructure were deleted after deployment and testing. Therefore, the previous AWS publishing and deployment workflow is not currently operational.

The current CI pipeline focuses on automated testing, Docker builds, and security scanning without requiring active AWS infrastructure.

## Docker Image Security with Trivy

I used Trivy to scan Docker images for known vulnerabilities and improve container security.

### Security Improvements

**Frontend Docker image:**

- Updated Alpine Linux packages using `apk upgrade --no-cache`.
- Rebuilt the frontend image after applying the package updates.

**Backend Docker image:**

- Removed unused npm, npx, Corepack, and Yarn tooling from the final runtime image.
- Changed the startup command to execute Node.js directly using `node src/server.js`.
- Kept the production application dependencies in the runtime image.

### Final Trivy Scan Results

| Docker Image | Detected Vulnerabilities |
|---|---:|
| Frontend | 0 |
| Backend | 0 |
| **Total** | **0** |

The final scans detected zero vulnerabilities in both images using the Trivy vulnerability database available at scan time.

These results do not guarantee that the images are completely vulnerability-free. Regular rescanning is important as new vulnerabilities are discovered.

## AWS Infrastructure Using Terraform

I used Terraform to provision AWS infrastructure in the Mumbai region (`ap-south-1`).

The infrastructure included:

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

The VPC was configured across two Availability Zones.

I successfully deployed and tested the application on Amazon EKS.

After completing the deployment and testing, I destroyed the AWS infrastructure to avoid unnecessary charges.

The Terraform configuration files are still available in the repository for learning and future practice.

**Important:** Running `terraform apply` can create billable AWS resources. Always review the Terraform plan, resource configuration, and AWS costs before applying.

## Kubernetes Deployment

I used Kubernetes to deploy and manage the application.

During my AWS deployment, I worked with:

| Component | Kubernetes Resource |
|---|---|
| Frontend | Deployment and Service |
| Backend | Deployment and Service |
| PostgreSQL | StatefulSet and Headless Service |
| Database Credentials | Secret |
| Database Initialization | ConfigMap |
| Persistent Storage | PVC using AWS EBS gp3 |

I also practised checking pods, services, deployments, storage classes, and persistent volume claims using `kubectl`.

The original EKS environment has been deleted. I now use a local Kind cluster to continue practising Kubernetes.

## Horizontal Pod Autoscaling (HPA)

I implemented Horizontal Pod Autoscaling for the backend application using Kubernetes HPA.

HPA automatically adjusts the number of backend pods based on CPU utilization.

### HPA Configuration

| Setting | Value |
|---|---|
| API Version | autoscaling/v2 |
| Metric | CPU utilization |
| CPU Target | 60% |
| Minimum Replicas | 2 |
| Maximum Replicas | 5 |

I also configured CPU and memory requests and limits for the backend Deployment.

### HPA Testing

I tested autoscaling locally using a Kind Kubernetes cluster and a temporary load-generator pod.

I sent 3,000 HTTP requests to the backend API and observed the HPA behaviour.

**Test results:**

| Test | Result |
|---|---|
| Initial Backend Replicas | 2 |
| CPU Utilization Observed | 106% |
| Configured CPU Target | 60% |
| Backend Scaling | 2 to 4 replicas |
| CPU After Load Test | 0–1% |
| Final Backend Replicas | 2 |
| Final Pod Status | 2/2 Running |

When CPU utilization increased above the configured target, HPA scaled the backend from two to four replicas. After the load test finished and CPU utilization decreased, HPA scaled the backend back to two replicas.

I verified the results using:

```bash
kubectl get hpa
kubectl describe hpa backend-hpa
kubectl get pods -l app=backend
kubectl top pods
```

**Note:** HPA implementation and testing were performed locally using Kind, not on the currently deleted AWS EKS cluster.

### Local Kubernetes Files

- `k8s/backend-local.yaml` – Backend Deployment and Service for Kind.
- `k8s/postgres-local.yaml` – PostgreSQL StatefulSet for Kind.
- `k8s/backend-hpa.yaml` – HPA configuration.

## Run the Application Locally

### Prerequisites

- Docker Desktop
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/vaishu159878/aws-3tier-application.git

cd aws-3tier-application
```

### Step 2: Start the Application

```bash
docker compose up -d --build
```

### Step 3: Check Containers

```bash
docker compose ps
```

### Step 4: Open the Application

Open the following URL in your browser:

```text
http://localhost:8082
```

### Step 5: Check Backend Health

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

### Step 6: Stop the Containers

```bash
docker compose down
```

The named database volume is retained when using this command. To remove volumes as well, Docker Compose provides the `-v` option.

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
| React Frontend | Completed and tested |
| Node.js Backend | Completed and tested |
| PostgreSQL Integration | Tested |
| CRUD Operations | Tested |
| Docker | Tested |
| Docker Compose | Tested |
| Nginx Reverse Proxy | Configured and tested |
| Terraform | AWS infrastructure created and destroyed |
| Amazon EKS | Previously deployed and tested |
| Amazon ECR | Previously used; repositories deleted |
| GitHub Actions CI | Implemented; all four jobs passed in run #17 |
| Trivy Security Scanning | Implemented; zero findings in final image scans |
| AWS OIDC | Previously configured; resources deleted |
| Kubernetes | Practised on EKS and Kind |
| Kubernetes HPA | Implemented and tested locally |
| HPA Scale-up and Scale-down | Verified on Kind |

## What I Learned

Through this project, I gained practical experience with:

- Building and running Docker containers.
- Using Docker Compose for multi-container applications.
- Understanding Kubernetes Deployments, Services, and StatefulSets.
- Working with Kubernetes ConfigMaps, Secrets, and PVCs.
- Creating AWS infrastructure using Terraform.
- Deploying applications on Amazon EKS.
- Building CI pipelines using GitHub Actions.
- Understanding AWS IAM and OIDC authentication.
- Scanning and improving Docker image security using Trivy.
- Implementing Kubernetes Horizontal Pod Autoscaling.
- Testing application behaviour under simulated load.
- Troubleshooting configuration and deployment issues.
- Understanding AWS cost management and infrastructure cleanup.

## Future Improvements

I plan to continue improving this project by:

- Learning and implementing Helm charts.
- Practising Argo CD and GitOps.
- Improving Prometheus and Grafana monitoring.
- Adding further application security checks.
- Improving CI/CD automation.
- Learning more about production Kubernetes deployments.

## About Me

**Vaishnavi Nalawade**

MCA Graduate | Aspiring Cloud / DevOps Engineer

GitHub: https://github.com/vaishu159878

Project Repository: https://github.com/vaishu159878/aws-3tier-application