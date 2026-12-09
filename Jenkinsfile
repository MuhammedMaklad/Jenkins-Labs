pipeline {
  agent any

  options {
    timestamps()
    timeout(time: 15, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '10'))
  }
  triggers{
    githubPush()
  }
  tools {
    nodejs "NodeJS-22"
  }
  stages {
    stage('Checkout'){
      steps {
        echo "Checking out the code..."
        checkout scm
      }
    }
    stage("Install Dependencies"){
      steps {
        sh 'npm ci'
      }
    }
    stage('Run Tests'){
      steps {
        sh 'npm test -- --ci'
      }
    }
    stage('Build'){
      steps {
        sh 'npm run build'
      }
    }
    stage('Archive Artifacts'){
      steps {
        archiveArtifacts(
          artifacts: 'dist/**',
          fingerprint: true
        )
      }
    }
  }
  post {
    always {
      echo "Pipeline finished."
    }
    success {
      echo "Application built successfully."
    }
    failure {
      echo "Build failed. Please check the logs."
    }
  }
}
