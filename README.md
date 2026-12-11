# AWS 3-Tier Application | End-to-End DevOps Project

An end-to-end DevOps project demonstrating how to develop, containerize, test, and deploy a three-tier Task Management Application using React, Node.js, PostgreSQL, Docker, Kubernetes, Terraform, and AWS.

The project includes automated CI workflows using GitHub Actions, secure AWS authentication through OpenID Connect (OIDC), and automated Docker image publishing to Amazon Elastic Container Registry (ECR).

## Project Overview

The application consists of three layers:

1. **Frontend:** React application built with Vite and served through Nginx.
2. **Backend:** Node.js and Express REST API.
3. **Database:** PostgreSQL 16 for persistent data storage.

Nginx acts as a reverse proxy between the frontend and backend.

The application was successfully deployed and tested on Amazon EKS, with PostgreSQL using persistent AWS EBS gp3 storage. The EKS infrastructure was subsequently destroyed to avoid ongoing compute costs.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 16 |
| Web Server | Nginx |
| Containers | Docker, Docker Compose |
| Container Registry | Amazon ECR |
| CI/CD | GitHub Actions |
| Cloud Authentication | AWS IAM, GitHub OIDC |
| Orchestration | Kubernetes, Amazon EKS |
| Cloud | Amazon Web Services |
| Infrastructure as Code | Terraform |
| Persistent Storage | AWS EBS gp3 |
| Version Control | Git, GitHub |

## Architecture

### 1. Application Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[Nginx Reverse Proxy]
    B --> C[React Frontend]
    B --> D[Node.js Express API]
    D --> E[(PostgreSQL Database)]
```

### 2. CI and Container Image Publishing Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Backend Tests]
    C --> E[Frontend Lint and Build]
    C --> F[Docker Image Build]
    F --> G[GitHub OIDC Authentication]
    G --> H[AWS IAM Role]
    H --> I[Amazon ECR]
    I --> J[Backend Image]
    I --> K[Frontend Image]
```



### 3. CI/CD and AWS ECR Architecture

```mermaid
flowchart TB
    DEV["Developer"] --> GH["GitHub Repository"]

    subgraph CI["CI Pipeline - GitHub Actions"]
        GH --> TEST["Backend Tests"]
        GH --> BUILD["Frontend Lint and Build"]
        GH --> DOCKER["Docker Image Build"]
        TEST --> DOCKER
        BUILD --> DOCKER
    end

    DOCKER --> OIDC["GitHub OIDC Authentication"]
    OIDC --> IAM["AWS IAM Role"]
    IAM --> ECR["Amazon ECR"]

    ECR --> BE["Backend Docker Image"]
    ECR --> FE["Frontend Docker Image"]

    subgraph APP["Three-Tier Application"]
        USER["User Browser"] --> NGINX["Nginx"]
        NGINX --> REACT["React Frontend"]
        NGINX --> API["Node.js Express API"]
        API --> DB[("PostgreSQL")]
    end

    ECR -. "Image source" .-> APP
```

**CI/CD workflow:**

- GitHub Actions runs when code is pushed to `main` or a pull request targets `main`.
- Backend tests run automatically.
- Frontend linting and production build are verified.
- Docker images are built for both application services.
- On pushes to `main`, GitHub Actions authenticates to AWS using OIDC.
- Docker images are tagged with the Git commit SHA and pushed to Amazon ECR.

AWS credentials are not stored as long-lived GitHub secrets. The workflow assumes a restricted IAM role through OIDC.

### 3. AWS EKS Architecture (Previously Tested)

```mermaid
flowchart TD
    A[User / Browser] --> B[Frontend Service]
    B --> C[React + Nginx Pod]
    C --> D[Backend Service]
    D --> E[Node.js + Express Pod]
    E --> F[PostgreSQL Service]
    F --> G[PostgreSQL StatefulSet]
    G --> H[Persistent Volume Claim]
    H --> I[AWS EBS gp3 Volume]
    J[Amazon ECR] --> C
    J --> E
```

The application was accessed during testing using Kubernetes port forwarding. No public LoadBalancer was provisioned.

## Features

- Create, read, update, and delete tasks.
- REST API developed using Express.js.
- PostgreSQL database integration and persistence.
- React frontend with Nginx reverse proxy.
- Dockerized frontend and backend services.
- Multi-container orchestration using Docker Compose.
- Automated backend testing using Node.js test runner and Supertest.
- Automated frontend linting and production builds.
- Automated Docker image builds using GitHub Actions.
- Secure AWS authentication using GitHub OIDC.
- Automated Docker image publishing to Amazon ECR.
- Commit-based Docker image tagging.
- AWS infrastructure provisioned using Terraform.
- Kubernetes Deployments, Services, StatefulSets, ConfigMaps, and Secrets.
- Persistent PostgreSQL storage using AWS EBS gp3.

## GitHub Actions CI Pipeline

Workflow file:

`.github/workflows/ci.yml`

### Pipeline Jobs

| Job | Responsibilities |
|---|---|
| Backend Tests | Install dependencies and execute automated tests |
| Frontend Lint and Build | Run ESLint and generate production build |
| Build and Push Docker Images | Build images, authenticate to AWS, and publish images to ECR |

### Backend Testing

The backend uses the Node.js built-in test runner and Supertest.

Automated tests cover:
- Health endpoint.
- Fetching tasks.
- Validation of blank task titles.
- Creating tasks.
- Handling missing tasks during deletion.

### AWS OIDC Authentication

GitHub Actions uses:

- `aws-actions/configure-aws-credentials`
- `aws-actions/amazon-ecr-login`
- AWS IAM OIDC identity provider.
- A restricted IAM role for ECR image publishing.

This avoids storing permanent AWS access keys in GitHub Actions.

### Docker Image Repositories

AWS region: `ap-south-1` (Mumbai)

**Backend ECR repository**

```text
694463833401.dkr.ecr.ap-south-1.amazonaws.com/three-tier-backend
```

**Frontend ECR repository**

```text
694463833401.dkr.ecr.ap-south-1.amazonaws.com/three-tier-frontend
```

Images are tagged using the Git commit SHA.

Example:

```text
three-tier-backend:9ef6e5f32f95edcf238f5a38322519143b1fed0c
three-tier-frontend:9ef6e5f32f95edcf238f5a38322519143b1fed0c
```

The original `v1` image tags are also preserved.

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

```text
http://localhost:8082
```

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

- AWS VPC (`10.0.0.0/16`).
- Internet Gateway.
- Two public and two private subnets.
- Route tables and associations.
- Security groups.
- Amazon EKS cluster.
- Managed EKS node group.
- IAM roles and policies.
- EBS CSI driver integration.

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

**Important:** The Terraform-managed EKS infrastructure was successfully destroyed after testing to avoid ongoing compute costs. The configuration is retained in the repository and can be reviewed or used to recreate infrastructure.

Always review AWS costs and resource status before applying Terraform.

## Kubernetes Deployment

The application was deployed and tested on Amazon EKS.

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

```text
http://localhost:8082
```

### Verify Database Persistence

```bash
kubectl exec postgres-0 -- psql -U appuser -d threetier -c "SELECT * FROM tasks;"
```

CRUD operations were tested, and database records were verified directly in PostgreSQL.

## Project Structure

```text
aws-3tier-application/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── aws-iam/
│   ├── github-trust-policy.json
│   └── ecr-push-policy.json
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
│   └── Kubernetes manifests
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

Only include filenames that actually exist in your repository. Do not commit Kubernetes Secret manifests containing real credentials, AWS credentials, or Terraform state files.

## Current Project Status

| Component | Status |
|---|---|
| React frontend | Completed |
| Node.js backend | Completed |
| PostgreSQL integration | Completed |
| CRUD operations | Tested |
| Dockerfiles | Completed |
| Docker Compose | Tested |
| Nginx reverse proxy | Tested |
| AWS VPC and networking | Provisioned and destroyed |
| AWS Security Groups | Provisioned and destroyed |
| Amazon EKS | Deployed, tested, and destroyed |
| EKS managed node group | Deployed and destroyed |
| Amazon ECR | Images published and verified |
| EBS CSI driver | Configured and tested |
| gp3 persistent storage | Configured and tested |
| Kubernetes application deployment | Tested |
| Backend-database connectivity | Verified |
| Database persistence | Verified |
| GitHub Actions CI | Completed |
| AWS OIDC authentication | Completed |
| Automated ECR image publishing | Completed |
| Amazon RDS | Future enhancement |
| Monitoring and Logging | Future enhancement |

## Future Enhancements

- Implement automated deployment to Amazon EKS.
- Introduce Helm charts for Kubernetes deployments.
- Integrate Prometheus and Grafana.
- Improve secrets management.
- Explore Amazon RDS for PostgreSQL.
- Implement production-grade security and high availability.

## Learning Outcomes

This project provided practical experience with:

- Three-tier application architecture.
- REST API development and testing.
- Docker image creation and containerization.
- Docker Compose.
- AWS networking and IAM.
- Infrastructure as Code using Terraform.
- Amazon EKS and Kubernetes.
- Persistent storage using AWS EBS.
- GitHub Actions CI workflows.
- GitHub OIDC authentication with AWS.
- Amazon ECR image publishing.
- Cloud cost awareness and infrastructure cleanup.

## Author

**Vaishnavi Nalawade**

MCA Graduate | Aspiring Cloud / DevOps Engineer

GitHub: https://github.com/vaishu159878

Project Repository: https://github.com/vaishu159878/aws-3tier-application
