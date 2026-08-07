# Homework #2 - Event Booking Platform (Node.js + Express + SQLite) https://event-booking-hw2.onrender.com

## Demo Video 

[![Event Booking Platform Demo](https://img.youtube.com/vi/GnG_GKE7TKw/maxresdefault.jpg)](https://youtu.be/GnG_GKE7TKw)

> 🎬 Click the thumbnail to watch the demo on YouTube.

## Quick Start
1) npm install
2) npm run init-db
3) npm start
4) Open http:https://event-booking-hw2.onrender.com

## Requirement Coverage
- DB connection layer: db/connection.js
- CRUD
  - READ (master): GET /events
  - READ (detail): GET /events/:id  (Event -> TicketType)
  - CREATE: GET /events/new + POST /events
  - UPDATE: GET /events/:id/edit + POST /events/:id
  - DELETE: POST /ticket-types/:id/delete
- SQL Injection demo:
  - vulnerable: GET /search/insecure?q=...
  - safe:       GET /search/secure?q=...
- JS validation: public/validate.js (validateEventForm)
- CSS styling: public/style.css
