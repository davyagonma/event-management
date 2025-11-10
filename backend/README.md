# Events Management Backend

This is the backend API for an event management platform, built with NestJS, TypeScript, Prisma, and PostgreSQL.

## Features

-   **Authentication:** JWT-based authentication with registration, login, and refresh token capabilities.
-   **User Management:** Basic user profile retrieval.
-   **Event Management:** CRUD operations for events, with public endpoints for listing and viewing.
-   **Order Management:** Create and view orders for event tickets.
-   **Ticket Management:** Redeem tickets using a unique code.

## Prerequisites

-   [Node.js](https://nodejs.org/) (v16 or higher)
-   [npm](https://www.npmjs.com/)
-   [PostgreSQL](https://www.postgresql.org/)
-   [Docker](https://www.docker.com/) (optional, for running a local database)

## Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd events-management-backend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up the database:**

    -   Make sure you have a PostgreSQL server running.
    -   Create a new database for the application.
    -   Copy the `.env.example` file to `.env`:

        ```bash
        cp .env.example .env
        ```

    -   Update the `DATABASE_URL` in the `.env` file with your PostgreSQL connection string. It should look like this:

        ```
        DATABASE_URL="postgresql://<user>:<password>@<host>:<port>/<database>?schema=public"
        ```

4.  **Run database migrations:**

    This will create all the necessary tables in your database.

    ```bash
    npx prisma migrate dev --name init
    ```

## Running the Application

-   **Development mode:**

    ```bash
    npm run start:dev
    ```

    The application will be available at `http://localhost:3000`.

-   **Production mode:**

    ```bash
    npm run build
    npm run start:prod
    ```

## API Endpoints

The API is prefixed with `/api`.

### Authentication

-   `POST /auth/register`: Register a new user.
-   `POST /auth/login`: Log in and receive JWT tokens.
-   `POST /auth/refresh`: Refresh an expired access token.

### Users

-   `GET /users/:id`: Get a user's profile (requires authentication).

### Events

-   `GET /events`: Get a list of all events.
-   `GET /events/:id`: Get a single event by its ID.
-   `POST /events`: Create a new event (requires authentication).
-   `PATCH /events/:id`: Update an event (requires authentication).
-   `DELETE /events/:id`: Delete an event (requires authentication).

### Orders

-   `POST /orders`: Create a new order (requires authentication).
-   `GET /orders/:id`: Get an order by its ID (requires authentication).

### Tickets

-   `POST /tickets/:code/redeem`: Redeem a ticket (requires authentication).

## Environment Variables

-   `DATABASE_URL`: The connection string for your PostgreSQL database.
-   `JWT_SECRET`: A secret key for signing JWTs.
