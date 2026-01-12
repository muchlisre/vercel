# Qibla Finder

A simple web application to determine the Qibla direction based on user geolocation. Built with React (Frontend) and Node.js (Backend) in a monorepo structure.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide React
- **Backend**: Node.js, Express, TypeScript
- **Deployment**: Vercel

## Project Structure

- `client/`: React frontend application
- `server/`: Node.js backend application
- `api/`: Vercel Serverless Functions entry point

## Prerequisites

- Node.js (v18+)
- npm

## Local Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Development Servers**
   To start both client and server concurrently:
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3001

## Deployment Configuration (Vercel)

This project is configured for deployment on Vercel.

1. **Connect to GitHub**
   - Push this repository to GitHub.
   - Go to Vercel Dashboard -> Add New Project -> Import from GitHub.

2. **Project Settings**
   - **Framework Preset**: Vite (or Other)
   - **Root Directory**: `.` (Root)
   - **Build Command**: `npm run build` (Builds both workspaces)
   - **Output Directory**: `client/dist` (Important: Point this to the frontend build output)
   - **Install Command**: `npm install`

3. **Environment Variables**
   No specific environment variables are required for basic functionality.
   However, for production CORS, you might want to configure allowed origins in the backend.

## Usage

1. Open the application in your browser.
2. Click "Get My Location" to retrieve your coordinates.
   - You must allow location access in your browser.
3. The application will calculate the Qibla direction and display a compass.
   - On mobile devices, the compass will rotate based on your device's orientation (North).
   - On iOS, you may need to click "Enable Compass" to grant permission.
4. Align the compass so "N" points North (or use the device heading) and follow the green Qibla indicator.

## License

MIT
