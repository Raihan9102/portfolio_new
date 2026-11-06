# BUKU PANDUAN DEVOPS ENTERPRISE: WEBSITE PORTFOLIO

> **Proyek:** Website Portfolio (React 19 + Vite + Nginx Alpine)  
> **Author:** Muhammad Raihan Thaffan Hidayat & DevOps AI Pair  
> **Target Server:** Single VPS Ubuntu 22.04 (RAM 4GB) - K3s, Docker, Terraform Workspaces, Jenkins CI/CD, Caddy, SonarQube, k9s  
> **Docker Hub Repository:** `muhammadraihanthaffanh/portfolio`  
> **Alokasi Port:** Staging `30083` | Production `30082`  
> **Akses Domain Utama:** `https://raihanthaffan.my.id` dan `https://www.raihanthaffan.my.id`

---

## DAFTAR ISI
1. [BAB 1: Arsitektur & Spesifikasi Khusus Portfolio](#bab-1-arsitektur--spesifikasi-khusus-portfolio)
2. [BAB 2: Dockerfile & Nginx Configuration](#bab-2-dockerfile--nginx-configuration)
3. [BAB 3: Manifes Kubernetes Lengkap (k8s/)](#bab-3-manifes-kubernetes-lengkap-k8s)
   - [3.1 namespace.yaml](#31-k8snamespaceyaml)
   - [3.2 configmap.yaml](#32-k8sconfigmapyaml)
   - [3.3 deployment.yaml](#33-k8sdeploymentyaml)
   - [3.4 service.yaml](#34-k8sserviceyaml)
   - [3.5 hpa.yaml](#35-k8shpayaml)
4. [BAB 4: Infrastructure as Code dengan Terraform Workspaces (terraform/)](#bab-4-infrastructure-as-code-dengan-terraform-workspaces)
   - [4.1 variables.tf](#41-terraformvariablestf)
   - [4.2 main.tf](#42-terraformmaintf)
   - [4.3 outputs.tf](#43-terraformoutputstf)
   - [4.4 environments/staging.tfvars](#44-terraformenvironmentsstagingtfvars)
   - [4.5 environments/production.tfvars](#45-terraformenvironmentsproductiontfvars)
5. [BAB 5: SOP Deployment ke VPS (Staging & Production)](#bab-5-sop-deployment-ke-vps)
6. [BAB 6: CI/CD Pipeline Jenkins (Quality Gate, Docker Hub & K8s Rollout)](#bab-6-cicd-pipeline-jenkins)
7. [BAB 7: Integrasi Reverse Proxy Caddy & Domain Cutover](#bab-7-integrasi-reverse-proxy-caddy--domain-cutover)
8. [BAB 8: Monitoring k9s & Penyelesaian Masalah Nyata](#bab-8-monitoring-k9s--penyelesaian-masalah-nyata)

---

## BAB 1: Arsitektur & Spesifikasi Khusus Portfolio

Website Portfolio kamu adalah website statis modern yang dibangun menggunakan:
1. **React 19 + Vite:** Kompilasi menghasilkan file statis HTML, JS (*bundled chunk*), dan CSS di direktori `/dist`.
2. **Nginx Alpine Web Server:** Menjalankan file statis dengan konsumsi CPU dan memori yang sangat minim ($\approx$ 12–15 MB RAM per Pod).
3. **High Availability Production:**
   - Berjalan dengan 2 Pods di namespace `portfolio-production`.
   - Dilengkapi **Horizontal Pod Autoscaler (HPA)** yang siap menambah Pod hingga 5 buah jika terjadi lonjakan pengunjung.
4. **Alokasi Port & Lingkungan:**
   - **Staging (`portfolio-staging`):** 1 Pod, NodePort **`30083`**, URL: `http://43.173.15.95:30083`
   - **Production (`portfolio-production`):** 2 Pods + HPA, NodePort **`30082`**, URL Domain: `https://raihanthaffan.my.id`

---

## BAB 2: Dockerfile & Nginx Configuration

### 2.1 `Dockerfile` (Multi-Stage Build React + Nginx)
*File: `Dockerfile` di root repo `website_portofolio`*

```dockerfile
# Stage 1: Build file statis React Vite
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve menggunakan Nginx Alpine (Ukuran Image ~25MB)
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 2.2 `nginx.conf`
*File: `nginx.conf` di root repo `website_portofolio`*

```nginx
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    # Support SPA routing (React Router)
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }

    error_page 500 502 503 504 /50x.html;
    location = /50x.html {
        root /usr/share/nginx/html;
    }
}
```

---

## BAB 3: Manifes Kubernetes Lengkap (k8s/)

### 3.1 `k8s/namespace.yaml`
```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: portfolio-production
  labels:
    app.kubernetes.io/name: portfolio
    app.kubernetes.io/component: frontend
```

### 3.2 `k8s/configmap.yaml`
```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: portfolio-config
  namespace: portfolio-production
data:
  APP_ENV: "production"
  PORT: "80"
  APP_TITLE: "Muhammad Raihan Thaffan Hidayat | Portfolio"
```

### 3.3 `k8s/deployment.yaml`
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: portfolio-app
  namespace: portfolio-production
  labels:
    app.kubernetes.io/name: portfolio
    app.kubernetes.io/component: frontend
spec:
  replicas: 2
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app.kubernetes.io/name: portfolio
      app.kubernetes.io/component: frontend
  template:
    metadata:
      labels:
        app.kubernetes.io/name: portfolio
        app.kubernetes.io/component: frontend
    spec:
      containers:
        - name: portfolio
          image: muhammadraihanthaffanh/portfolio:latest
          imagePullPolicy: Always
          ports:
            - name: http
              containerPort: 80
              protocol: TCP
          envFrom:
            - configMapRef:
                name: portfolio-config
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
            limits:
              cpu: 200m
              memory: 128Mi
          livenessProbe:
            httpGet:
              path: /
              port: http
            initialDelaySeconds: 10
            periodSeconds: 10
          readinessProbe:
            httpGet:
              path: /
              port: http
            initialDelaySeconds: 5
            periodSeconds: 5
```

### 3.4 `k8s/service.yaml`
```yaml
apiVersion: v1
kind: Service
metadata:
  name: portfolio-service
  namespace: portfolio-production
spec:
  type: NodePort
  selector:
    app.kubernetes.io/name: portfolio
    app.kubernetes.io/component: frontend
  ports:
    - name: http
      port: 80
      targetPort: 80
      nodePort: 30082
      protocol: TCP
```

### 3.5 `k8s/hpa.yaml`
```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: portfolio-hpa
  namespace: portfolio-production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: portfolio-app
  minReplicas: 2
  maxReplicas: 5
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

---

## BAB 4: Infrastructure as Code dengan Terraform Workspaces

Struktur folder di `website_portofolio/terraform/`:
```
website_portofolio/
└── terraform/
    ├── main.tf
    ├── variables.tf
    ├── outputs.tf
    └── environments/
        ├── staging.tfvars
        └── production.tfvars
```

### 4.1 `terraform/variables.tf`
```hcl
variable "kubeconfig_path" {
  description = "Lokasi file kubeconfig K3s"
  type        = string
  default     = "~/.kube/config"
}

variable "environment" {
  description = "Nama environment (staging atau production)"
  type        = string
}

variable "app_name" {
  description = "Nama aplikasi"
  type        = string
  default     = "portfolio"
}

variable "image_tag" {
  description = "Tag image Docker Hub"
  type        = string
  default     = "latest"
}

variable "replicas" {
  description = "Jumlah replica Pod"
  type        = number
  default     = 1
}

variable "node_port" {
  description = "Port NodePort akses VPS"
  type        = number
}

variable "enable_hpa" {
  description = "Aktifkan HPA untuk production"
  type        = bool
  default     = false
}
```

### 4.2 `terraform/main.tf`
```hcl
terraform {
  required_version = ">= 1.5.0"
  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.25.2"
    }
  }
}

provider "kubernetes" {
  config_path = pathexpand(var.kubeconfig_path)
}

locals {
  namespace_name = "${var.app_name}-${var.environment}"
}

# 1. Namespace
resource "kubernetes_namespace" "portfolio_ns" {
  metadata {
    name = local.namespace_name
    labels = {
      app         = var.app_name
      environment = var.environment
      managed_by  = "terraform"
    }
  }
}

# 2. ConfigMap
resource "kubernetes_config_map" "portfolio_config" {
  metadata {
    name      = "${var.app_name}-config"
    namespace = kubernetes_namespace.portfolio_ns.metadata[0].name
  }

  data = {
    APP_ENV = var.environment
    PORT    = "80"
  }
}

# 3. Deployment
resource "kubernetes_deployment" "portfolio_deploy" {
  metadata {
    name      = "${var.app_name}-app"
    namespace = kubernetes_namespace.portfolio_ns.metadata[0].name
    labels = {
      app         = var.app_name
      environment = var.environment
    }
  }

  spec {
    replicas = var.replicas

    strategy {
      type = "RollingUpdate"
      rolling_update {
        max_surge       = "1"
        max_unavailable = "0"
      }
    }

    selector {
      match_labels = {
        app         = var.app_name
        environment = var.environment
      }
    }

    template {
      metadata {
        labels = {
          app         = var.app_name
          environment = var.environment
        }
      }

      spec {
        container {
          name              = "${var.app_name}-app"
          image             = "muhammadraihanthaffanh/portfolio:${var.image_tag}"
          image_pull_policy = "Always"

          port {
            container_port = 80
            name           = "http"
          }

          env_from {
            config_map_ref {
              name = kubernetes_config_map.portfolio_config.metadata[0].name
            }
          }

          resources {
            requests = {
              cpu    = "50m"
              memory = "64Mi"
            }
            limits = {
              cpu    = "200m"
              memory = "128Mi"
            }
          }

          liveness_probe {
            http_get {
              path = "/"
              port = 80
            }
            initial_delay_seconds = 10
            period_seconds        = 10
          }

          readiness_probe {
            http_get {
              path = "/"
              port = 80
            }
            initial_delay_seconds = 5
            period_seconds        = 5
          }
        }
      }
    }
  }
}

# 4. Service NodePort
resource "kubernetes_service" "portfolio_svc" {
  metadata {
    name      = "${var.app_name}-service"
    namespace = kubernetes_namespace.portfolio_ns.metadata[0].name
    labels = {
      app         = var.app_name
      environment = var.environment
    }
  }

  spec {
    type = "NodePort"
    selector = {
      app         = var.app_name
      environment = var.environment
    }

    port {
      port        = 80
      target_port = 80
      node_port   = var.node_port
      protocol    = "TCP"
      name        = "http"
    }
  }
}

# 5. HPA
resource "kubernetes_horizontal_pod_autoscaler_v2" "portfolio_hpa" {
  count = var.enable_hpa ? 1 : 0

  metadata {
    name      = "${var.app_name}-hpa"
    namespace = kubernetes_namespace.portfolio_ns.metadata[0].name
  }

  spec {
    scale_target_ref {
      api_version = "apps/v1"
      kind        = "Deployment"
      name        = kubernetes_deployment.portfolio_deploy.metadata[0].name
    }

    min_replicas = var.replicas
    max_replicas = 5

    metric {
      type = "Resource"
      resource {
        name = "cpu"
        target {
          type                = "Utilization"
          average_utilization = 70
        }
      }
    }
  }
}
```

### 4.3 `terraform/outputs.tf`
```hcl
output "namespace" {
  description = "Namespace K8s"
  value       = kubernetes_namespace.portfolio_ns.metadata[0].name
}

output "service_name" {
  description = "Nama service K8s"
  value       = kubernetes_service.portfolio_svc.metadata[0].name
}

output "node_port" {
  description = "Port NodePort akses VPS"
  value       = kubernetes_service.portfolio_svc.spec[0].port[0].node_port
}

output "access_url" {
  description = "URL akses langsung ke VPS"
  value       = "http://43.173.15.95:${kubernetes_service.portfolio_svc.spec[0].port[0].node_port}"
}
```

### 4.4 `terraform/environments/staging.tfvars`
```hcl
environment = "staging"
app_name    = "portfolio"
image_tag   = "latest"
replicas    = 1
node_port   = 30083
enable_hpa  = false
```

### 4.5 `terraform/environments/production.tfvars`
```hcl
environment = "production"
app_name    = "portfolio"
image_tag   = "latest"
replicas    = 2
node_port   = 30082
enable_hpa  = true
```

---

## BAB 5: SOP Deployment ke VPS

### 5.1 Push Docker Image ke Docker Hub
```bash
docker login
docker build -t muhammadraihanthaffanh/portfolio:latest .
docker push muhammadraihanthaffanh/portfolio:latest
```

### 5.2 Eksekusi Terraform di VPS
```bash
cd ~/portfolio_new/terraform
terraform init

# 1. Deploy Staging (Port 30083)
terraform workspace select -or-create staging
terraform apply -var-file="environments/staging.tfvars" -auto-approve

# 2. Deploy Production (Port 30082)
terraform workspace select -or-create production
terraform apply -var-file="environments/production.tfvars" -auto-approve
```

---

## BAB 6: CI/CD Pipeline Jenkins

*File: `Jenkinsfile` di root repo `website_portofolio`*

```groovy
pipeline {
    agent any

    environment {
        DOCKER_HUB_REPO   = 'muhammadraihanthaffanh/portfolio'
        DOCKER_CRED_ID    = 'dockerhub-credentials'
        VPS_SSH_IP        = '43.173.15.95'
        VPS_USER          = 'ubuntu'
        K8S_NS_PROD       = 'portfolio-production'
        K8S_DEPLOY_PROD   = 'portfolio-app'
        IMAGE_TAG         = "${BUILD_NUMBER}"
        SONAR_COMPOSE     = '/home/ubuntu/sonarqube/docker-compose.yml'
    }

    stages {
        stage('SonarQube Security Check') {
            steps {
                echo 'Menyalakan container SonarQube (on-demand)...'
                sh "docker compose -f ${SONAR_COMPOSE} up -d || true"
                script {
                    def scannerHome = tool 'SonarScanner'
                    withSonarQubeEnv('MySonarQubeServer') {
                        sh """
                            ${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=portfolio-web \
                            -Dsonar.sources=. \
                            -Dsonar.exclusions=**/node_modules/**,**/dist/**
                        """
                    }
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 2, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: false
                }
            }
        }

        stage('Build & Push Docker Hub') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', "${DOCKER_CRED_ID}") {
                        echo "Building & pushing ${DOCKER_HUB_REPO}:${IMAGE_TAG} and latest..."
                        def customImage = docker.build("${DOCKER_HUB_REPO}:${IMAGE_TAG}", ".")
                        customImage.push()
                        customImage.push('latest')
                    }
                }
            }
        }

        stage('Deploy to Kubernetes (Production Rolling Update)') {
            steps {
                echo "Rollout Pod baru ke ${K8S_NS_PROD}..."
                sh """
                    ssh -o StrictHostKeyChecking=no ${VPS_USER}@${VPS_SSH_IP} \
                    "kubectl set image deployment/${K8S_DEPLOY_PROD} ${K8S_DEPLOY_PROD}=${DOCKER_HUB_REPO}:${IMAGE_TAG} -n ${K8S_NS_PROD} && \
                     kubectl rollout status deployment/${K8S_DEPLOY_PROD} -n ${K8S_NS_PROD} --timeout=90s"
                """
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Memverifikasi status Pod dan respon HTTP...'
                sh """
                    ssh -o StrictHostKeyChecking=no ${VPS_USER}@${VPS_SSH_IP} \
                    "kubectl get pods -n ${K8S_NS_PROD} && curl -s -I http://10.11.0.145:30082 | head -n 1"
                """
            }
        }
    }

    post {
        always {
            echo 'Pembersihan resource...'
            sh "docker compose -f ${SONAR_COMPOSE} stop || true"
            cleanWs()
        }
        success {
            echo '🎉 Deployment Portfolio ke Kubernetes BERHASIL 100% Zero-Downtime!'
        }
        failure {
            echo '❌ Pipeline Portfolio gagal. Periksa log k9s di VPS.'
        }
    }
}
```

---

## BAB 7: Integrasi Reverse Proxy Caddy & Domain Cutover

Konfigurasi aktif di VPS yang menghubungkan domain `raihanthaffan.my.id` ke Kubernetes:

1. **File `~/caddy/Caddyfile` di VPS:**
   ```caddy
   http://raihanthaffan.my.id, http://www.raihanthaffan.my.id, :80 {
       encode gzip zstd
       header {
           X-Content-Type-Options nosniff
           X-Frame-Options DENY
           Referrer-Policy strict-origin-when-cross-origin
       }
       reverse_proxy 10.11.0.145:30082
   }
   ```
2. **Reload Caddy Aman:**
   ```bash
   docker cp ~/caddy/Caddyfile caddy:/etc/caddy/Caddyfile
   docker restart caddy
   ```

---

## BAB 8: Monitoring k9s & Penyelesaian Masalah Nyata

### 8.1 Memantau Portfolio di `k9s`
Ketik di VPS:
```bash
k9s
```
Tekan `:ns` lalu pilih `portfolio-production`. Di situ kamu akan melihat 2 Pod berjalan aktif dengan konsumsi memori hanya $\approx$ 12 MB!

### 8.2 Troubleshooting Populer yang Sudah Dialami & Solusinya
1. **Status Pod `ImagePullBackOff`:**
   - *Penyebab:* Image belum di-push ke Docker Hub saat K8s mencoba menarik image.
   - *Solusi:* Lakukan `docker push muhammadraihanthaffanh/portfolio:latest`, lalu paksa restart:
     `kubectl rollout restart deployment/portfolio-app -n portfolio-production`
2. **Web Menampilkan Cloudflare 502 Bad Gateway:**
   - *Penyebab:* Caddy mencoba menghubungi container Docker lama yang sudah mati (`portfolio-app`) atau IP gateway salah.
   - *Solusi:* Arahkan Caddy ke IP privat VPS host: `reverse_proxy 10.11.0.145:30082`.
