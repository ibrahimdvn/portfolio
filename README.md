# İbrahim Can Düven – In Pursuit of Curiosity

The personal website of İbrahim Can Düven, who reflects with curiosity on technology, science, and humanity. Projects, research articles, intellectual explorations, and his personal learning journey come together on this platform.

## 1. Technical Infrastructure

The project consists of a static website built using modern web technologies and server-side functions.

**Technologies used:**
- **Hosting and deployment:** Netlify
- **Server-side processing:** Netlify Functions
- **Database:** Netlify Database (PostgreSQL)
- **Content management:** Centralized content system based on PostgreSQL
- **Authentication:** Server-side administrator login

Site content and administrator login credentials are stored in a central PostgreSQL database. This allows content management to be handled independently of the static site files.

## 2. Database Configuration

Before deploying to Netlify, Netlify Database must be enabled and the relevant database must be connected to the project.

The SQL migration file located in the `netlify/database/migrations/` directory sets up the initial database configuration. During the initial setup, the necessary tables are created, and the site’s existing public content is imported into the database as seed data.

The administrator password and database connection information are not stored in the source code. This information is managed exclusively through Netlify project environment variables.

## 3. Local Development Environment

To run the project in a local environment, **Node.js version 22.12 or higher** is required. Additionally, the local PostgreSQL infrastructure is run via Docker Compose.

### Installation and Execution

Run the following commands in sequence in the project directory:

```bash
npm install
npm run build
docker compose up -d
npm start
```

Once installation is complete, the website can be viewed at the following local address:

`http://localhost:3000`

### Environment Variables

PostgreSQL connection details and administrator account configurations are read from the `.env` file.

This file contains sensitive information and must not be added to the GitHub repository under any circumstances. Ensure that the environment variables are correctly defined and that the local database connection is working.

Local PostgreSQL data is stored in a persistent volume named `portfolio-postgres-data` created by Docker. This ensures that database data is preserved even if the container is restarted or stopped.

## 4. Netlify Deployment

To publish the project, the GitHub repository must first be linked to a Netlify project.

The deployment configuration is managed via the `netlify.toml` file. This file defines the build command and the directory to be published.

During the build process, only files permitted for use on the client side are transferred to the `dist/` directory. Server-side code, SQL migration files, documentation, and environment configuration files are not included in the static deployment package.

### Netlify Functions

Server-side operations are performed via Netlify Functions located in the `netlify/functions/` directory.

The application’s API endpoints are as follows:

| API Endpoint | Function |
|---|---|
| `/api/content` | Retrieving and managing site content |


Translated with DeepL.com (free version)
