
pipeline {
    agent any

    environment {
        NODE = 'C:\\Program Files\\nodejs\\node.exe'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Check Environment') {
            steps {
                bat '''
                echo Checking development tools...
                "%NODE%" --version
                "C:\\Program Files\\Git\\cmd\\git.exe" --version
                '''
            }
        }

        stage('Validate Project Files') {
            steps {
                bat '''
                echo Checking required project files...

                if not exist index.html exit /b 1
                if not exist style.css exit /b 1
                if not exist script.js exit /b 1
                if not exist firebase.js exit /b 1

                echo All required files exist.
                '''
            }
        }

        stage('JavaScript Syntax Tests') {
            steps {
                bat '''
                "%NODE%" --check script.js
                if errorlevel 1 exit /b 1

                "%NODE%" --check firebase.js
                if errorlevel 1 exit /b 1

                echo JavaScript syntax tests passed.
                '''
            }
        }

        stage('Deployment') {
            steps {
                echo 'Tests passed. Ready for Vercel deployment configuration.'
            }
        }
    }

    post {
        success {
            echo 'CI pipeline completed successfully!'
        }

        failure {
            echo 'CI pipeline failed. Check the console output.'
        }
    }
}
