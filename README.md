# Terraform + Ansible AWS Deployment

> Provision an Ubuntu EC2 instance on AWS with **Terraform**, configure it with reusable **Ansible roles**, and package a React app as a lightweight **multi-stage Docker image** served by Nginx.

[![Terraform](https://img.shields.io/badge/IaC-Terraform-7B42BC?logo=terraform&logoColor=white)](https://www.terraform.io/)
[![Ansible](https://img.shields.io/badge/Config-Ansible-EE0000?logo=ansible&logoColor=white)](https://www.ansible.com/)
[![Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![AWS](https://img.shields.io/badge/Cloud-AWS-FF9900?logo=amazonaws&logoColor=white)](https://aws.amazon.com/)
[![React](https://img.shields.io/badge/App-React%20%2B%20Vite-61DAFB?logo=react&logoColor=black)](https://react.dev/)

---

## What this project demonstrates

- **Infrastructure as Code** — EC2 instance, key pair and security group defined in Terraform
- **Dynamic AMI lookup** — always uses the latest official Canonical Ubuntu 22.04 image
- **Configuration management** — two Ansible roles (`nodejs`, `nginx`) built with the standard role layout
- **Idempotent automation** — apt modules, `deb822_repository`, and `changed_when` for clean re-runs
- **Multi-stage Docker builds** — Node 20 build stage → tiny `nginx:alpine` runtime image
- **Secret hygiene** — keys, state files and `.tfvars` excluded through `.gitignore`

The React app in `app/` is also the build target of my [Jenkins + SonarQube CI/CD pipeline](https://github.com/hawkhanandev/jenkins-docker-sonarqube-cicd).

---

## Architecture

```mermaid
flowchart LR
    Dev["💻 Local machine"]

    subgraph TF["Terraform"]
        AMI["Ubuntu 22.04 AMI lookup"]
        KP["aws_key_pair"]
        SG["Security Group<br/>(SSH :22)"]
        EC2["aws_instance<br/>t3.micro"]
    end

    subgraph AN["Ansible"]
        R1["role: nodejs<br/>(runs locally)"]
        R2["role: nginx<br/>(runs on EC2)"]
    end

    Dev -->|terraform apply| TF
    AMI --> EC2
    KP --> EC2
    SG --> EC2
    EC2 -->|public_ip output| AN
    Dev -->|ansible-playbook| AN
    R2 -->|SSH| EC2
```

---

## Repository structure

```
.
├── terraform/
│   ├── provider.tf          # AWS provider (~> 5.0), region us-east-1
│   ├── ec2.tf               # Ubuntu AMI data source + EC2 instance + public_ip output
│   ├── key.tf               # Key pair from a local public key
│   └── sg.tf                # Security group (SSH ingress, all egress)
│
├── ansible/
│   ├── inventory.ini        # local + ec2 host groups
│   ├── install_nodejs.yml   # Playbook: nodejs role locally, nginx role on EC2
│   └── roles/
│       ├── nodejs/          # NodeSource repo + Node.js (version via defaults)
│       └── nginx/           # Install, enable and start Nginx
│
└── app/                     # React 19 + Vite app
    ├── Dockerfile           # Multi-stage: node:20-alpine → nginx:alpine
    └── src/                 # Components: Navbar, Hero, FeatureGrid, InteractiveDemo, Footer
```

---

## Getting started

### Prerequisites
- Terraform ≥ 1.5, Ansible ≥ 2.15, Docker
- AWS CLI configured (`aws configure`)
- An SSH key pair at `~/my-ec2-key` / `~/my-ec2-key.pub`

### 1. Provision the server

```bash
cd terraform
terraform init
terraform plan
terraform apply
terraform output public_ip
```

### 2. Configure it with Ansible

Put the IP from the previous step into `ansible/inventory.ini`, then:

```bash
cd ansible
ansible-playbook -i inventory.ini install_nodejs.yml
```

This installs Node.js on your machine (via the `nodejs` role) and Nginx on the EC2 instance (via the `nginx` role).

### 3. Build and run the app container

```bash
cd app
docker build -t react-vite-app .
docker run -d -p 8080:80 react-vite-app
# open http://localhost:8080
```

### 4. Clean up

```bash
cd terraform && terraform destroy
```

---

## What I'd improve next

- Add HTTP (80) ingress and restrict SSH to my own IP instead of `0.0.0.0/0`
- Generate the Ansible inventory automatically from `terraform output`
- Store Terraform state remotely in S3 with DynamoDB locking
- Add an Ansible role that deploys the Docker image to the server

(Most of these are implemented in my larger project, [aws-devops-infrastructure](https://github.com/hawkhanandev/aws-devops-infrastructure).)
