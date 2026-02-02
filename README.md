# 🗳️ SecureVote

### Transparent & Tamper-Proof Electronic Voting System with End-to-End Integrity

A **secure, web-based electronic voting platform** designed to ensure fair elections through cryptographic security, robust access control, and complete auditability. The system models real-world election workflows, enabling **Voters**, **Election Officials**, and **Auditors** to participate in a transparent process while guaranteeing **vote anonymity** and **result integrity**.

Engineering decisions are informed by core democratic principles—**One Person, One Vote**—translating requirements into features like multi-factor authentication, vote encryption, immutable logging, and real-time fraud detection. The focus is on building a trustworthy system that resists tampering and ensures verifiable results.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=white)
![Security](https://img.shields.io/badge/Security-AES--256-red)
![Integrity](https://img.shields.io/badge/Integrity-Verifiable-blue)
![License](https://img.shields.io/badge/License-ISC-blue)

---

## 📋 System Modules

### 1. 🆔 Voter Identity & Access Module
- Handles secure voter registration and identity verification (KYC)
- Implements **Multi-Factor Authentication (MFA)** for login
- Prevents double-voting through unique voter hashing
- Account lockout protection against impersonation attempts

### 2. 🗳️ Ballot & Vote Management Module
- Manages **encrypted digital ballots**
- Stores votes using **AES-256-GCM encryption** to ensure secrecy
- Separates voter identity from vote data (Anonymization)
- Secure storage of candidates, parties, and election metadata

### 3. ⚖️ Election Integrity Module
- Enforces election timelines (Start/End times) strictly
- Validates voter eligibility per constituency/district
- Prevents ballot tampering via cryptographic checksums
- **Zero-knowledge proof** concepts to verify vote validity without revealing choice

### 4. 🤖 AI & Fraud Detection Module (ML / DL)
- **Anomaly Detection**: Identifies suspicious login patterns or IP spikes
- **Predictive Analytics**: Voter turnout forecasting and resource allocation
- Uses **sanitized metadata** for model training to protect privacy
- Real-time alerting for potential bot attacks or DDoS attempts

### 5. 🛡️ Security & Threat Mitigation Module
- Real-time monitoring of system integrity
- Detects abnormal access patterns (e.g., rapid voting from single IP)
- Automated IP blocking for suspicious behavior
- Helmet.js protection against XSS, CSRF, and injection attacks

### 6. 📝 Immutable Audit & Logging Module
- Logs **every system action** (Login, Vote Cast, Admin Action)
- Captures IP addresses, timestamps, and request headers
- Ensures traceability for **post-election audits**
- Read-only logs to prevent history tampering

### 7. 📊 Reporting Module (Purpose-Based Reports)

| Report Type | Description |
| :--- | :--- |
| **Turnout Reports** | Real-time voting statistics by region |
| **Result Summaries** | Candidate vote counts (Post-election only) |
| **Audit Reports** | System integrity checks & access logs |
| **Integrity Reports** | Verification of total votes vs. total voters |

---

## ✨ Key Features

### 🔐 Security & Privacy
- **Vote Anonymity** — Cryptographic separation of voter identity from ballot data
- **End-to-End Encryption** — Votes are encrypted from the client browser to the database
- **Role-Based Access Control (RBAC)** — Strict separation of duties between Admins and Officials
- **Immutable Logging** — Non-erasable audit trails for legal verification
- **Session Management** — Auto-logout and session timeouts to prevent unauthorized access

### 👥 User Roles
| Role | Capabilities |
|------|-------------|
| **Voter** | Register, verify identity, cast secure vote, view election status |
| **Official** | Manage constituencies, verify voter identities, oversee election phases |
| **Admin** | System configuration, user management, audit log review, generate results |

### 🗳️ Ballot Records
- Encrypted vote data (Candidate selection, Timestamp)
- Constituency/Ward mapping
- Digital signatures for ballot authenticity
- Tamper-evident record storage

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js (≥18) | Runtime Environment |
| Express.js | API Framework |
| PostgreSQL| Vote & User Storage |
| Mongoose | Data Modeling |
| JWT | Secure Authentication |
| Helmet | HTTP Security Headers |
| bcryptjs | Password Hashing |
| AES-256-GCM | Vote Encryption |

### Frontend
| Technology | Purpose |
|------------|---------|
| React 19 | Interactive UI |
| Vite | Fast Build Tool |
| React Router v7 | Navigation |
| Axios | API Communication |
| Tailwind CSS | Responsive Styling |

---

## 📁 Project Structure
```text
frontend/
├── assets/                       # Static assets
│   ├── css/                      # Stylesheets
│   │   └── style.css             # Main stylesheet
│   ├── images/                   # Static images
│   └── js/                       # Client-side scripts
│       ├── auth.js               # Authentication logic
│       ├── face-mock.js          # Face recognition simulation
│       └── nfc-mock.js           # NFC tap simulation
├── admin.html                    # Admin dashboard UI
├── index.html                    # Landing page
├── login.html                    # Voter login page
└── register.html                 # Voter registration page
package.json                      # Project dependencies
```
---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18.0.0
- MongoDB instance (local or Atlas)

### Installation

bash
# Clone the repository
git clone [https://github.com/yourusername/secure-vote.git](https://github.com/yourusername/secure-vote.git)
cd securevote

# Install backend dependencies
npm install

# Install frontend dependencies
cd client && npm install

---

### Environment Variables
Create a .env file in the root directory:
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
VOTE_ENCRYPTION_KEY=your_64_character_hex_key
ELECTION_START_DATE="2024-01-01T09:00:00Z"
ELECTION_END_DATE="2024-01-02T17:00:00Z"
ALLOWED_ORIGINS=http://localhost:5173

💡 Security Note: Never commit your .env file. The VOTE_ENCRYPTION_KEY is critical for decrypting ballots.

---

### Running the Application
Bash
# Start backend server (development)
npm run dev

# In a new terminal - Start frontend
cd client
npm run dev

| Service | URL |
| :--- | :--- |
| **Backend API** | `http://localhost:5000` |
| **Frontend** | `http://localhost:5173` |

---


## 🔐 Security & Integrity Implementation

| Feature | Implementation |
| :--- | :--- |
| **Vote Secrecy** | Votes are stored with AES-256 encryption; keys are managed via env vars. |
| **One Voter, One Vote** | Database constraints and unique hashing prevent duplicate ballots. |
| **Tamper Resistance** | Blockchain logging ensures modification of cast ballots is impossible. |
| **Audit Trail** | All critical actions (Vote, Login, Edit) create read-only log entries. |
| **Injection Protection** | Input validation and strict security headers using Helmet.js. |

---

###📜 Compliance & Standards
#Election Integrity Principles
✅ Anonymity: The system design ensures no vote can be linked back to a voter identity after casting.

✅ Verifiability: Logs ensure that the number of votes cast equals the number of voters who participated.

✅ Availability: System designed to be accessible only during the legal election window.

---

###🤝 Contributing
Contributions are welcome! Please ensure all changes uphold the security and integrity standards of the project.

---

###📝 License
This project is licensed under the ISC License.

