# Shopping List App

## Stack

- React + TypeScript im Frontend
- Mantine + Zustand im Frontend
- Express + TypeScript im Backend
- MongoDB + Mongoose für Persistenz
- Docker Compose für MongoDB im lokalen Setup

## Setup

Voraussetzungen:
- Node.js
- npm
- Docker Desktop oder eine lokale Docker-Engine

1. Abhängigkeiten im Projekt-Root installieren:

   ```bash
   npm install
   ```

2. Sicherstellen, dass Docker läuft.

3. Den kompletten lokalen Stack starten:

   ```bash
   npm run dev
   ```

4. Die Anwendung im Browser öffnen:

   ```text
   http://localhost:5173
   ```

`npm run dev` startet MongoDB, das Express-Backend auf `http://localhost:4000` und das React-Frontend auf `http://localhost:5173`.

Für das Standard-Setup sind keine `.env`-Dateien erforderlich. Beispiel-Dateien liegen in `backend/.env.example` und `frontend/.env.example`.

## API

- `GET /items`
- `POST /items`
- `PUT /items/:id`
- `DELETE /items/:id`
- `GET /health`
