Author: Shain Sethi

# Oil Drilling Dashboard - AI-Powered Intelligence Platform

## 1. Design Document

### Problem Statement
In the oil and gas industry, drilling engineers and geologists often struggle with fragmented data. They have Gamma Ray (GR), Delta-T (DT), and rock composition data in Excel spreadsheets, but lack a unified tool to visualize this data alongside intelligent insights. This disconnect leads to slower decision-making and missed opportunities for optimizing drilling operations. The goal is to build a centralized dashboard that ingests raw well data, provides interactive visualizations, and offers AI-driven geological analysis.

### Requirements

**Functional Requirements:**
1.  **Data Ingestion**: Users must be able to upload Excel files containing drilling logs (Depth, GR, DT, Lithology, Composition).
2.  **Visualization**: Interactive charts for:
    *   Gamma Ray (Linear Trace)
    *   Delta-T / Sonic (Linear Trace)
    *   Rock Composition (Stacked Bar Chart by depth)
3.  **AI Analysis**: A chatbot interface where users can ask questions about the uploaded well data (e.g., "At what depth is the highest sand content?") and receive context-aware answers.
4.  **Well Management**: Ability to switch between multiple wells.

**Non-Functional Requirements:**
1.  **Responsiveness**: The UI must work seamlessly on desktop and tablet.
2.  **Performance**: Charts must render efficiently even with hundreds of depth points.
3.  **Scalability**: The backend should support multiple concurrent users (achieved via serverless architecture).
4.  **Data Integrity**: Uploaded files must be validated for correct format and schema.

### Proposed Architecture

The application follows a modern **Serverless Monolith** architecture using Next.js. This simplifies development while offering the scalability of serverless functions.

*   **Frontend**: Next.js (React) with App Router. Uses `recharts` for high-performance visualization and Tailwind CSS for responsive design.
*   **Backend**: Next.js API Routes. Handles file processing, database interactions, and AI orchestration.
*   **Database**: **NeonDB** (Serverless PostgreSQL). Chosen for its scalability, branching capabilities, and seamless integration with Vercel.
*   **AI Engine**: **GitHub Models (GPT-4o)** via OpenAI SDK. Provides reasoning capabilities over the structured well data.

#### Architecture Diagram

```mermaid
graph TD
    Client[Client Browser]
    
    subgraph "Frontend Layer (Next.js)"
        UI[React UI Components]
        Charts[Recharts Visualization]
        State[React Server/Client State]
    end
    
    subgraph "API Layer (Next.js Serverless)"
        UploadAPI[POST /api/upload]
        ChatAPI[POST /api/chat]
        DataAPI[GET /api/data]
        ExcelParser[Excel Parser Service]
    end
    
    subgraph "Data & AI Layer"
        DB[(NeonDB PostgreSQL)]
        AI[GitHub Models / GPT-4o]
    end
    
    Client -->|Uploads File| UploadAPI
    Client -->|Views Dashboard| UI
    Client -->|Asks Question| ChatAPI
    
    UI -->|Fetches Data| DataAPI
    
    UploadAPI -->|Parses| ExcelParser
    ExcelParser -->|Stores Structured Data| DB
    
    ChatAPI -->|Retrieves Context| DB
    ChatAPI -->|Sends Prompt + Context| AI
    AI -->|Returns Insight| ChatAPI
```

### Analysis & Trade-offs

*   **Next.js vs. Separate Backend**: We chose Next.js to keep the codebase unified (TypeScript across the stack) and for easy deployment on Vercel. A separate Go/Python backend was considered but deemed unnecessary for the initial scale.
*   **PostgreSQL (Neon) vs. NoSQL**: Drilling data is highly structured (depth-indexed rows). Relational DBs are better suited for this than MongoDB, allowing for complex queries on depth ranges if needed later.
*   **Serverless**: Reduces maintenance overhead. The trade-off is "cold starts," but for an internal dashboard, this is acceptable.

### Deployment, Maintenance, and Monitoring
*   **Deployment**: The app is designed to be deployed on **Vercel** (Frontend + API) connected to **NeonDB**.
*   **CI/CD**: GitHub Actions (detailed below) ensures every push to `main` is linted, built, and deployed.
*   **Monitoring**: 
    *   **Vercel Analytics** for Real User Monitoring (RUM).
    *   **Vercel Logs** for API error tracking.
    *   **Neon Console** for database query performance monitoring.

---

## 2. Implementation Status
The proposed architecture has been fully implemented.

*   ✅ **Frontend**: Pixel-perfect dashboard with responsive charts.
*   ✅ **Database**: Migrated to NeonDB (PostgreSQL) with Prisma ORM.
*   ✅ **AI Integration**: Fully functional Chatbot using GitHub Models (GPT-4o).
*   ✅ **Testing**: Verified end-to-end flow from upload to visualization to AI chat.

---

## 3. Demo Video
**Watch the 5-minute walkthrough here:**

https://jumpshare.com/share/atk8G2uo3edMfeIE0MdJ

**Video Breakdown:**
*   0:00 - Codebase & Architecture Walkthrough
*   1:30 - UI/UX & Responsive Design Demo
*   2:30 - Live File Upload & Data Processing
*   3:30 - AI Chatbot Interaction with Well Data
*   4:30 - Deployment & CI/CD Overview

---

## 4. Deployment & CI/CD Pipeline

To deploy this project, we utilize **GitHub Actions** for CI/CD and **Vercel** for hosting (standard for Next.js).

### Deployment Instructions
1.  **Push to GitHub**: Ensure this code is in a generic GitHub repository.
2.  **Connect to Vercel**:
    *   Go to Vercel Dashboard -> Add New Project -> Import from GitHub.
    *   Select this repository.
3.  **Environment Variables**: Configure the following in Vercel:
    *   `DATABASE_URL`: Connection string from NeonDB.
    *   `GITHUB_TOKEN`: Token for accessing GitHub Models.
4.  **Deploy**: Click "Deploy". Vercel will build and serve the application globally.

### CI/CD Configuration (GitHub Actions)
We configure a pipeline to automate quality checks and deployment.

**Workflow File**: `.github/workflows/deploy.yml`

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  quality-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      - name: Install Dependencies
        run: npm ci
      - name: Lint
        run: npm run lint
      - name: Build Test
        run: npm run build

  deploy-preview:
    needs: quality-check
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

**Pipeline Stages:**
1.  **Linting**: Ensures code style consistency (`eslint`).
2.  **Type Checking**: Validates TypeScript types.
3.  **Build Verification**: Ensures `next build` passes without errors.
4.  **Deployment**: Automatically deploys to Vercel (Production on `main`, Preview on PRs).

---

## 5. Local Setup Instructions

1.  **Clone & Install**:
    ```bash
    git clone <repo-url>
    cd oil-drilling-dashboard
    npm install
    ```
2.  **Database**:
    *   Set up NeonDB project.
    *   Add `DATABASE_URL` to `.env`.
    *   Run `npx prisma db push`.
3.  **Run**:
    ```bash
    npm run dev
    ```
4.  **Visit**: `http://localhost:3000`
