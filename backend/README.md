# Workspace Reservation Management System

Minimal full-stack prototype for a coworking reservation assessment.

## What is included

- `backend/`: Node.js + Express + Sequelize API
- `frontend/`: React + Vite client

## Implemented scope

### Backend
- API key protection with `x-api-key`
- `GET /espacios`
- `GET /espacios/:id`
- `GET /reservas?page=1&pageSize=10`
- `POST /reservas`
- `DELETE /reservas/:id`
- SQLite relational database through Sequelize ORM
- Automatic seed data for locations and spaces
- Reservation conflict validation per space/day
- Maximum 3 reservations per client per week
- One unit test and one integration test

### Frontend
- View spaces
- Select a space
- Create a reservation
- View reservations with pagination
- Delete a reservation
- Basic loading, success, and error states

## Quick start

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run start
```

Backend runs on `http://localhost:4000`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## API key

Use the same API key in both apps.

Default value in examples:

```txt
dev-api-key
```

Send it through:

```txt
x-api-key: dev-api-key
```

## Run tests

```bash
cd backend
npm test
```

## Assumptions

- This is a prototype, so spaces are seeded automatically instead of exposing full admin CRUD.
- SQLite is used to keep setup lightweight. The structure is still relational and uses an ORM, so it can be swapped to PostgreSQL or MySQL later.
- Reservation times use `HH:mm` strings.
- Weekly limit means a client can have at most 3 reservations whose `reservationDate` falls in the same Monday to Sunday week.

## Nice follow-ups if you want to extend it

- Full CRUD for locations and spaces
- Update reservation endpoint
- PostgreSQL instead of SQLite
- Docker setup
- MQTT consumer and admin telemetry dashboard
