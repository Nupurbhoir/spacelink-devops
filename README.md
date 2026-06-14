# Project SpaceLink – Deep Space Mission Operations & Telemetry Platform

## Overview
SpaceLink is a highly resilient DevOps ecosystem supporting mission-critical space operations, telemetry streams, and interplanetary research missions. This repository contains the complete infrastructure, containerization, orchestration, and continuous deployment configurations.

## Deliverables
- **Application**: Next.js Telemetry Dashboard
- **Infrastructure**: Terraform (AWS EKS, VPC, ECR)
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Kubernetes (Deployments, Services, HPA, ConfigMaps, Secrets)
- **CI/CD**: Jenkins Pipeline
- **Observability**: Prometheus & Grafana
- **Logging**: ELK Stack (Elasticsearch, Kibana)
- **Security**: HashiCorp Vault

---

## Architecture Diagram

```mermaid
graph TD;
    subgraph "Space Operations Platform (Kubernetes/EKS)"
        A[Ingress Controller] --> B(SpaceLink App Service);
        B --> C1[SpaceLink Pod 1];
        B --> C2[SpaceLink Pod 2];
        B --> C3[SpaceLink Pod 3];
    end

    subgraph "Monitoring & Logging"
        P[Prometheus] --> |Scrapes metrics| C1;
        P --> |Scrapes metrics| C2;
        G[Grafana] --> |Reads data| P;
        E[Elasticsearch] --> K[Kibana];
        C1 --> |Logs| E;
    end

    subgraph "Security"
        V[HashiCorp Vault] --> |Injects Secrets| C1;
    end

    subgraph "CI/CD Pipeline"
        J[Jenkins] --> |Builds & Tests| D[Docker Registry / ECR];
        J --> |Deploys| A;
    end
```

---

## Deployment Diagram

```mermaid
graph TD;
    subgraph "AWS Cloud (Region: us-east-1)"
        subgraph "VPC (10.0.0.0/16)"
            subgraph "Public Subnets"
                IGW[Internet Gateway]
                ALB[Application Load Balancer]
            end
            subgraph "Private Subnets"
                EKS[EKS Cluster]
                subgraph "Node Group"
                    Pod[SpaceLink App Pods]
                    Vault[Vault Pod]
                    Prometheus[Prometheus Pod]
                end
            end
        end
        ECR[Elastic Container Registry]
    end

    IGW --> ALB;
    ALB --> EKS;
    EKS --> Pod;
    Pod --> ECR;
```

---

## Disaster Recovery Plan

### RPO & RTO Objectives
- **Recovery Point Objective (RPO):** 5 minutes (Telemetry is mission-critical).
- **Recovery Time Objective (RTO):** 15 minutes (Automated via Terraform & Kubernetes).

### Failover Strategies
1. **Multi-AZ Deployment:** The EKS cluster spans 3 Availability Zones (us-east-1a, 1b, 1c). If an entire AZ fails, Kubernetes auto-schedules pods to healthy nodes in remaining zones.
2. **Autoscaling:** HPA automatically scales SpaceLink App from 3 to 10 pods based on CPU utilization to handle burst traffic from communication blackouts.
3. **Data Backups:** Vault and Elasticsearch volumes must be backed up daily using EBS snapshots or AWS Backup.
4. **Infrastructure Recovery:** If the entire region goes down, the `terraform apply` pipeline can instantly spin up a mirrored environment in `us-west-2`.

### Incident Response
- **Telemetry Interruption:** Grafana alerts trigger PagerDuty if Prometheus detects a drop in metrics ingestion rate.
- **Cyberattack:** Jenkins pipeline runs SAST and dependency audits before deployment. ECR auto-scans images. Vault revokes dynamic database credentials if anomalous access is detected.
