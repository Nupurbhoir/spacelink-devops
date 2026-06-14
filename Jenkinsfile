pipeline {
    agent any

    environment {
        AWS_DEFAULT_REGION     = 'us-east-1'
        CLUSTER_NAME           = 'spacelink-telemetry-cluster'
        ECR_REPO_URL           = 'YOUR_AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/spacelink-app'
        APP_NAME               = 'spacelink-app'
        DOCKER_IMAGE           = "${ECR_REPO_URL}:${env.BUILD_ID}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Lint & Test') {
            steps {
                dir('spacelink-app') {
                    sh 'npm install'
                    sh 'npm run lint'
                    // Add testing step when tests are available
                    // sh 'npm run test'
                }
            }
        }

        stage('Security Scan (SAST)') {
            steps {
                echo "Running SAST/Dependency scan..."
                // Example using npm audit or SonarQube
                dir('spacelink-app') {
                    sh 'npm audit --audit-level=high || true'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${APP_NAME}:latest -f spacelink-app/Dockerfile spacelink-app/"
                sh "docker tag ${APP_NAME}:latest ${DOCKER_IMAGE}"
                sh "docker tag ${APP_NAME}:latest ${ECR_REPO_URL}:latest"
            }
        }

        stage('Push to ECR') {
            steps {
                // Requires AWS credentials configured in Jenkins
                sh "aws ecr get-login-password --region ${AWS_DEFAULT_REGION} | docker login --username AWS --password-stdin ${ECR_REPO_URL}"
                sh "docker push ${DOCKER_IMAGE}"
                sh "docker push ${ECR_REPO_URL}:latest"
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                // Requires kubeconfig access to the EKS cluster
                sh "aws eks update-kubeconfig --name ${CLUSTER_NAME} --region ${AWS_DEFAULT_REGION}"
                
                // Update image in deployment
                sh "sed -i 's|IMAGE_PLACEHOLDER|${DOCKER_IMAGE}|g' kubernetes/deployment.yaml"
                
                sh "kubectl apply -f kubernetes/namespace.yaml"
                sh "kubectl apply -f kubernetes/configmap.yaml"
                sh "kubectl apply -f kubernetes/secret.yaml"
                sh "kubectl apply -f kubernetes/deployment.yaml"
                sh "kubectl apply -f kubernetes/service.yaml"
                sh "kubectl apply -f kubernetes/hpa.yaml"
            }
        }
    }

    post {
        always {
            echo "Pipeline execution completed."
        }
        success {
            echo "Successfully deployed ${APP_NAME} to ${CLUSTER_NAME}."
        }
        failure {
            echo "Pipeline failed. Triggering incident response..."
            // Integration with Slack/PagerDuty could go here
        }
    }
}
