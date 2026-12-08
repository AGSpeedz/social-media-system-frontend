
# Social Media System — Milestone 3

## Project Description

The Social Media System is a web application developed for the Java Web Programming course at Champlain College Saint-Lambert.

This project is the third milestone of the Social Media System term project. It provides a React and TypeScript frontend that communicates with the Spring Boot REST API developed in Milestone 2.

The application allows users to manage social media users, posts, and interactions through a responsive and consistent graphical interface.

## Deployment Links

- Frontend: https://social-media-system-frontend.onrender.com/
- Backend: https://social-media-system.onrender.com
- Swagger API Documentation: https://social-media-system.onrender.com/swagger-ui/index.html
- Backend Repository: https://github.com/AGSpeedz/social-media-system
- Frontend Repository: https://github.com/AGSpeedz/social-media-system-frontend

## Technologies Used

### Frontend

- React
- TypeScript
- Vite
- React Router
- Axios
- Recharts
- Lucide React
- CSS
- ESLint

### Backend

- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- H2 Database
- Lombok
- Gradle
- Swagger / OpenAPI

### Deployment and Version Control

- Git
- GitHub
- Docker
- Render

## Application Features

### Dashboard

- Total number of users
- Total number of posts
- Total number of interactions
- Average interactions per post
- Bar chart comparing likes and comments
- Statistics calculated dynamically using backend data

### Users Management

- View all registered users
- View individual user details
- Create new users
- Edit existing users
- Delete users with confirmation
- View posts associated with a user
- Navigate directly to related posts

### Posts Management

- View all published posts
- View individual post details
- Create new posts
- Edit existing posts
- Delete posts with confirmation
- Select an existing user as the author
- View associated author information
- View likes and comments associated with a post

### Interactions Management

- View all interactions
- View individual interaction details
- Create likes and comments
- Edit existing interactions
- Delete interactions with confirmation
- Select existing users and posts
- Conditional validation for comment text
- Navigate to associated users and posts

### Additional Features

- Responsive desktop and mobile layouts
- Reusable UI components
- Form validation
- Loading indicators
- Empty states
- Error messages
- Success notifications
- Centralized REST API communication
- TypeScript interfaces for request and response DTOs

## Entity Relationships

The application manages three main resources:

- User
- Post
- Interaction

A user can create multiple posts, while each post belongs to one author.

A user can create multiple interactions, and a post can receive multiple interactions.

The frontend supports navigation between related resources and consumes the following aggregated DTOs developed in Milestone 2:

- UserWithPostsResponseDTO
- PostWithAuthorResponseDTO

Users can navigate from a user's details page to their associated posts and from a post's details page to its associated author.

Related resources can also be selected using dropdown menus when creating or editing posts and interactions.

## Prerequisites

Before running the frontend locally, make sure the following tools are installed:

- Node.js (a version supported by the project's Vite version)
- npm
- Git

## Installation Instructions

### 1. Clone the repository

    git clone https://github.com/AGSpeedz/social-media-system-frontend.git

### 2. Navigate to the project directory

    cd social-media-system-frontend

### 3. Install dependencies

    npm install

### 4. Configure environment variables

Create a file named `.env` in the root directory of the project.

The `.env.example` file provides an example of the required configuration.

Add the following environment variable:

    VITE_API_BASE_URL=https://social-media-system.onrender.com

This variable specifies the base URL of the deployed Spring Boot REST API.

### 5. Start the development server

    npm run dev

Open the local URL displayed in the terminal.

The backend permits local frontend origins on ports 5173, 5174, and 5175.

The Spring Boot backend does not need to run locally because the frontend communicates with the deployed backend on Render.

## Production Build

To generate the production version of the application, run:

    npm run build

The production files will be generated inside the `dist` directory.

To preview the production build locally, stop the development server and run:

    npm run preview -- --port 5175 --strictPort

Open the following URL:

http://localhost:5175/

## Code Quality

To check the frontend source code using ESLint, run:

    npm run lint

## Frontend Project Structure

    social-media-system-frontend/
    |
    |-- public/
    |
    |-- src/
    |   |-- components/
    |   |   |-- ui/
    |   |       |-- Layout.tsx
    |   |       |-- LoadingState.tsx
    |   |       |-- ErrorBanner.tsx
    |   |       |-- StatusBadge.tsx
    |   |
    |   |-- modules/
    |   |   |-- dashboard/
    |   |   |   |-- pages/
    |   |   |       |-- DashboardPage.tsx
    |   |   |
    |   |   |-- user/
    |   |   |   |-- types.ts
    |   |   |   |-- pages/
    |   |   |       |-- UsersPage.tsx
    |   |   |       |-- UserDetailPage.tsx
    |   |   |       |-- UserFormPage.tsx
    |   |   |
    |   |   |-- post/
    |   |   |   |-- types.ts
    |   |   |   |-- pages/
    |   |   |       |-- PostsPage.tsx
    |   |   |       |-- PostDetailPage.tsx
    |   |   |       |-- PostFormPage.tsx
    |   |   |
    |   |   |-- interaction/
    |   |       |-- types.ts
    |   |       |-- pages/
    |   |           |-- InteractionsPage.tsx
    |   |           |-- InteractionDetailPage.tsx
    |   |           |-- InteractionFormPage.tsx
    |   |
    |   |-- routes/
    |   |   |-- index.tsx
    |   |
    |   |-- services/
    |   |   |-- http.ts
    |   |   |-- api.ts
    |   |
    |   |-- utils/
    |   |   |-- date.ts
    |   |   |-- apiError.ts
    |   |
    |   |-- App.tsx
    |   |-- App.css
    |   |-- index.css
    |   |-- main.tsx
    |
    |-- .env.example
    |-- .gitignore
    |-- eslint.config.js
    |-- index.html
    |-- package.json
    |-- package-lock.json
    |-- tsconfig.json
    |-- tsconfig.app.json
    |-- tsconfig.node.json
    |-- README.md
    |-- vite.config.ts

## Application Architecture

The frontend follows a modular architecture that separates responsibilities into different layers.

### Presentation Layer

Contains application pages and reusable UI components responsible for displaying information and handling user interactions.

### API and Services Layer

Contains the centralized Axios HTTP configuration and API functions responsible for communicating with the Spring Boot backend.

### Data Modeling Layer

Contains TypeScript interfaces and types representing the resources, request DTOs, response DTOs, and aggregated responses.

### Routing Layer

Uses React Router to manage navigation between the dashboard, resource listing pages, details pages, and create and edit forms.

### Utilities

Contains reusable functions for formatting dates and extracting meaningful API error messages.

## API Integration

All communication with the Spring Boot backend is centralized in the services directory.

The `http.ts` file configures the Axios HTTP client using the environment variable.

The `api.ts` file contains functions for retrieving, creating, updating, and deleting users, posts, and interactions.

The frontend uses HTTP requests and JSON data to communicate with the backend.

### Main API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Retrieve all users |
| GET | /api/users/{id} | Retrieve a specific user |
| POST | /api/users | Create a user |
| PUT | /api/users/{id} | Update a user |
| DELETE | /api/users/{id} | Delete a user |
| GET | /api/users/{id}/posts | Retrieve a user and their posts |
| GET | /api/posts | Retrieve all posts |
| GET | /api/posts/{id} | Retrieve a specific post |
| POST | /api/posts | Create a post |
| PUT | /api/posts/{id} | Update a post |
| DELETE | /api/posts/{id} | Delete a post |
| GET | /api/posts/{id}/author | Retrieve a post and its author |
| GET | /api/posts/{id}/interactions | Retrieve interactions associated with a post |
| GET | /api/interactions | Retrieve all interactions |
| GET | /api/interactions/{id} | Retrieve a specific interaction |
| POST | /api/interactions | Create an interaction |
| PUT | /api/interactions/{id} | Update an interaction |
| DELETE | /api/interactions/{id} | Delete an interaction |

No hardcoded data is used to replace backend operations.

## Validation and Error Handling

The application validates user input before submitting requests to the backend.

Validation includes:

- Required fields
- Email format validation
- Username length validation
- Post content validation
- Required related-resource selections
- Conditional comment text validation

The backend remains responsible for enforcing business rules and database constraints.

The application also provides loading indicators, empty-state messages, success notifications, error banners, and confirmation dialogs before deleting records.

## Deployment

The frontend is deployed as a Render Static Site.

- Build command: npm install && npm run build
- Publish directory: dist
- Environment variable: VITE_API_BASE_URL

The backend is deployed as a separate Render Web Service using Docker.

Cross-Origin Resource Sharing (CORS) is configured in Spring Boot to allow communication from the deployed frontend and supported local development origins.

A Render rewrite rule supports React Router navigation:

- Source: /*
- Destination: /index.html
- Action: Rewrite

## Known Limitations

The backend uses an in-memory H2 database. Changes made to records are lost when the backend restarts.

The backend automatically initializes sample data when the application starts.

The deployed backend may require additional startup time following inactivity on Render.
