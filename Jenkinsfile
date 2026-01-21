pipeline {
    agent any
    
    environment {
        AWS_ACCOUNT_ID = '776060340745'
        AWS_REGION = 'us-east-1'
        ECR_REGISTRY = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
        FRONTEND_REPO = 'tech-challenge-frontend'
        BACKEND_REPO = 'tech-challenge-backend'
        CLUSTER_NAME = 'tech-challenge-cluster'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh 'docker build -t ${ECR_REGISTRY}/${BACKEND_REPO}:${BUILD_NUMBER} .'
                }
            }
        }
        
        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh 'docker build -t ${ECR_REGISTRY}/${FRONTEND_REPO}:${BUILD_NUMBER} .'
                }
            }
        }
        
        stage('Login to ECR') {
            steps {
                sh "aws ecr get-login-password --region ${AWS_REGION} | docker login --username AWS --password-stdin ${ECR_REGISTRY}"
            }
        }
        
        stage('Push to ECR') {
            steps {
                sh "docker push ${ECR_REGISTRY}/${BACKEND_REPO}:${BUILD_NUMBER}"
                sh "docker push ${ECR_REGISTRY}/${FRONTEND_REPO}:${BUILD_NUMBER}"
            }
        }
        
        stage('Deploy to ECS') {
            steps {
                sh """
                aws ecs update-service \
                  --cluster ${CLUSTER_NAME} \
                  --service backend-service \
                  --force-new-deployment
                
                aws ecs update-service \
                  --cluster ${CLUSTER_NAME} \
                  --service frontend-service \
                  --force-new-deployment
                """
            }
        }
    }
}
