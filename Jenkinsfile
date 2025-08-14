pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                git branch: 'master', url: 'https://github.com/alwiassidiqi/docker-node-mysql.git'
            }
        }
        stage('Build Docker Images') {
            steps {
                sh 'docker-compose build'
            }
        }
        stage('Deploy Containers') {
            steps {
                sh 'docker-compose down && docker-compose up -d'
            }
        }
    }
}
