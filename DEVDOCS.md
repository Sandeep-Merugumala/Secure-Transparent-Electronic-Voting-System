# Developer Documentation

## 1. System Architecture

The Secure Transparent Electronic Voting System is built on a microservices-inspired architecture, featuring a central backend API and multiple role-specific frontend applications.

### Components

| Component | Path | Port | Description |
| :--- | :--- | :--- | :--- |
| **Backend API** | `backend-api` | `5000` | Central Node.js/Express server. Handles authentication, voting logic, database interactions, and blockchain simulation. |
| **Voter Portal** | `project-voter` | `5174` | React app for voters to view candidates and cast ballots. |
| **Election Admin** | `project-election-admin` | `5173` | React app for managing elections, candidates, and constituencies. |
| **Observer Portal** | `project-observer` | `5175` | React app for real-time election monitoring and auditing. |
| **System Admin** | `project-sys-admin` | `5176` | React app for technical administration and system health. |
| **Voter Registration**| `project-voter-registration`| `5177` | Public portal for new voter registration. |

### Technology Stack

-   **Backend**: Node.js, Express.js
-   **Database**: PostgreSQL
-   **Frontend**: React, Vite, Tailwind CSS
-   **Security**: AES-256-GCM encryption, JWT Authentication, Helmet.js
-   **Testing**: Vitest

## 2. Database Schema

The system uses PostgreSQL. Key tables include:

-   **`voters`**: Stores voter profiles, authentication data, and face descriptors.
-   **`votes`**: Stores cast votes.
    -   `transaction_hash`: SHA-256 hash of the vote.
    -   `prev_hash`: Hash of the previous vote (Blockchain link).
    -   `candidate_id`: Encrypted vote data.
-   **`candidates`**: Stores candidate details (Name, Party, Symbol, Constituency).
-   **`constituencies`**: List of electoral constituencies.
-   **`admins`**: Administrative users with role-based access.
-   **`logs`**: Immutable audit logs for all system actions.

## 3. API Documentation

### Authentication & Authorization
-   **Headers**: `Authorization: Bearer <token>`
-   **Middleware**: `authMiddleware` validates JWT and user roles.

### Key Endpoints

#### Election Management
-   `GET /api/election/status`: Get current election phase (PRE_POLL, LIVE, ENDED).
-   `GET /api/election/public-key`: Retrieve election public key for encryption.
-   `POST /api/election/update`: Update election phase (Admin only).

#### Voter Services
-   `POST /api/registration/submit`: Submit new voter registration application.
-   `GET /api/application/status/:referenceId`: Check registration status.
-   `POST /api/verify-voter`: Authenticate voter using approved ID.
-   `GET /api/voter/ballot/:voterId`: Get candidates for voter's constituency.
-   `POST /api/vote/cast`: Submit an encrypted vote.

#### Administration
-   `POST /api/admin/login`: Admin authentication.
-   `GET /api/admin/voters`: List all voters.
-   `POST /api/candidate`: Add a new candidate.
-   `POST /api/constituency`: Add a new constituency.
-   `GET /api/audit/logs`: Retrieve system audit logs.

#### Integrity & P2P
-   `GET /api/integrity-check`: Verify blockchain integrity (hash linking).
-   `GET /api/public-ledger`: Get recent blocks for public verification.

## 4. Development Workflow

### Setup
1.  **Install Dependencies**: `npm run install:all`
2.  **Database**: Ensure PostgreSQL is running and `SecureVote` database exists.
3.  **Seeding**: Use `setup.ps1` or run seed scripts in `backend-api/` to populate initial data.

### Running Locally
-   **All Services**: `npm run dev:all` (Starts Backend + All Frontends)
-   **Individual**: `npm run backend`, `npm run voter`, etc.

### Testing
-   **Unit Tests**: `npm run test:all` (Uses Vitest)
-   **UI Tests**: `npm run test:ui`

## 5. Security Practices

-   **Secrets**: Store sensitive keys (DB credentials, JWT secrets) in `.env` files. Never commit them.
-   **Encryption**: All votes are encrypted on the client side before transmission.
-   **Validation**: Input validation is enforced on all API endpoints.
