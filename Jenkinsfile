
pipeline {
    agent any

    environment {
        BACKEND_IMAGE = "blog-backend:ci-${BUILD_NUMBER}"
        FRONTEND_IMAGE = "blog-frontend:ci-${BUILD_NUMBER}"
        TRIVY_IMAGE = 'aquasec/trivy:latest'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/KAVIN1037/Project-04-Blog-App.git'
            }
        }

        stage('Build Backend') {
            steps {
                sh 'docker build -t $BACKEND_IMAGE backend'
            }
        }

        stage('Build Frontend') {
            steps {
                sh 'docker build -t $FRONTEND_IMAGE frontend'
            }
        }

        stage('Backend Tests') {
            steps {
                dir('backend') {
                    sh 'npm ci'
                    sh 'npm test'
                }
            }
        }

        stage('Trivy Backend Scan') {
            steps {
                sh '''
                    docker run --rm \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -v trivy-cache:/root/.cache/ \
                      $TRIVY_IMAGE image \
                      --scanners vuln \
                      --severity HIGH,CRITICAL \
                      --exit-code 1 \
                      --format table \
                      $BACKEND_IMAGE
                '''
            }
        }

        stage('Trivy Frontend Scan') {
            steps {
                sh '''
                    docker run --rm \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -v trivy-cache:/root/.cache/ \
                      $TRIVY_IMAGE image \
                      --scanners vuln \
                      --severity HIGH,CRITICAL \
                      --exit-code 1 \
                      --format table \
                      $FRONTEND_IMAGE
                '''
            }
        }

        stage('Security Check Passed') {
            steps {
                echo 'No HIGH or CRITICAL vulnerabilities found.'
            }
        }

        stage('Deploy Backend') {
            steps {
                sh '''
                    kubectl set image deployment/blog-backend \
                      backend=$BACKEND_IMAGE -n project-04
                '''
            }
        }

        stage('Verify Backend Rollout') {
            steps {
                sh 'kubectl rollout status deployment/blog-backend -n project-04 --timeout=180s'
            }
        }

        stage('Deploy Frontend') {
            steps {
                sh '''
                    kubectl set image deployment/blog-frontend \
                      frontend=$FRONTEND_IMAGE -n project-04
                '''
            }
        }

        stage('Verify Frontend Rollout') {
            steps {
                sh 'kubectl rollout status deployment/blog-frontend -n project-04 --timeout=180s'
            }
        }

        stage('Deployment Verification') {
            steps {
                sh 'kubectl get deployments -n project-04'
                echo 'CI/CD security scan and deployment stages completed.'
            }
        }
    }
}
