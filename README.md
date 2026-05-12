# 🛡️ AWS Security Operations Center (SOC) Dashboard

## 🚀 Project Overview
A **production-style Security Operations Center (SOC)** dashboard built using **React + AWS Serverless Architecture**.  
It simulates real-time cyber threat detection, monitoring, and incident response using AWS services.

---

## 🏗️ Architecture
Frontend (React Dashboard on EC2 + Nginx)
    ↓
API Gateway
    ↓
AWS Lambda (Node.js 24.x)
    ↓
CloudWatch Logs + Metrics
    ↓
SNS Alerts

---

## ✨ Key Features

🔴 Real-time threat monitoring dashboard  
📊 Live security analytics charts  
⚠️ Incident feed (DDoS, brute force, port scan simulation)  
🔔 Email alerts via SNS  
📡 Serverless backend using Lambda  
📈 Auto-updating metrics every 5 seconds  
🧠 Cloud-native architecture design  
🧾 CloudWatch logging integration  

---

## ☁️ AWS Services Used

- ⚡ AWS Lambda (Node.js 24.x)
- 🌐 API Gateway
- 📊 Amazon CloudWatch
- 🔔 Amazon SNS
- 🖥️ Amazon EC2 (Frontend hosting)
- 🔐 IAM Roles & Policies
- 🌍 Security Groups

---

## 🧩 Frontend Stack

- React (Vite)
- Recharts (Graphs)
- Lucide React Icons
- CSS Glassmorphism UI

---

## 📊 Dashboard Modules

### 1. Threat Overview
Displays:
- Active threats
- Blocked attacks
- Failed login attempts
- System status

### 2. Live Charts
- Attack trends over time
- Severity distribution (Pie chart)

### 3. Incident Feed
- Real-time simulated attack logs
- Severity classification
- Status tracking

---

## 🧪 Security Simulation

Simulated attack types:
- DDoS Attack
- Brute Force Login Attempts
- Port Scanning
- Suspicious IP Activity

---

## 🔁 Real-Time Behavior

- API refresh every 5 seconds
- Dynamic metrics from Lambda
- Live UI updates without reload

---

## 📸 Screenshots Included

- Full SOC dashboard UI
- AWS Lambda execution logs
- CloudWatch metrics dashboard
- API Gateway configuration
- EC2 deployment

---

## 🎯 Outcome

This project demonstrates:
- Cloud architecture design skills
- Serverless backend development
- Real-time monitoring systems
- Production-grade AWS deployment
- Security-focused system design

---

## 👨‍💻 Author

Akshay Gangani