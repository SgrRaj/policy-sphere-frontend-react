# Policy Sphere — Insurance Policy Management (Frontend)

React frontend for the Insurance Policy Management System, with customer, agent, and admin dashboards connected to the Spring Boot REST API.

## Tech Stack

React 18 · Axios · HTML5 · CSS3 · Create React App

## Features

- Customer registration/login, policy browsing and purchase, claim submission with document upload
- Agent and admin dashboards for managing customers, policies, and claim approval/rejection
- Configurable API base URL for local and cloud deployments

## Local Setup

```bash
npm install
npm start
```
Runs on `http://localhost:3000`, talking to `http://localhost:8183` by default.

## Deploy / Configure API URL

Set `REACT_APP_API_URL` to your backend URL before building:

```bash
REACT_APP_API_URL=https://your-backend-url npm run build
```

All API calls (including document upload URLs) use `src/config.js`, which reads `REACT_APP_API_URL`.

## Backend

Paired Spring Boot API: [policy-sphere-backend-springboot](https://github.com/SgrRaj/policy-sphere-backend-springboot)
