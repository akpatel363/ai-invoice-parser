# Proto - Invoice Extraction App

A full-stack application for extracting data from invoices using AI Agents.

## Features

- **Backend**: Express.js with TypeScript, Zod validation, Helmet security, and AI Agents integration.
- **Frontend**: React (Vite) with TanStack Query, Tailwind CSS (via shadcn/ui), and Drag & Drop upload.
- **History**: Local storage caching of extraction results.
- **Dockerized**: Easy deployment with Docker Compose.

## Prerequisites

- Node.js (v18+)
- pnpm (v10+)
- Anthropic API Key

## Setup

### Environment Variables

1.  Backend: Copy `.env.example` to `.env` and fill in your API key.
    ```bash
    cp .env.example .env
    ```
2.  Frontend: Copy `fe/.env.example` to `fe/.env` (default API URL is configured).
    ```bash
    cp fe/.env.example fe/.env
    ```

### Local Development

1.  **Install Dependencies**:

    ```bash
    pnpm install
    cd fe && pnpm install && cd ..
    ```

2.  **Start Backend**:

    ```bash
    pnpm dev
    ```

3.  **Start Frontend**:
    ```bash
    cd fe && pnpm dev
    ```

### Running with Docker

1.  Ensure you have Docker and Docker Compose installed.
2.  Run the application:
    ```bash
    docker-compose up --build
    ```
3.  Access the frontend at `http://localhost:5173`.
