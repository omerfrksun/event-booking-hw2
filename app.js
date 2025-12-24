const express = require("express");
const path = require("path");

const eventsRouter = require("./routes/events");
const ticketTypesRouter = require("./routes/ticketTypes");
const searchRouter = require("./routes/search");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => res.redirect("/events"));

app.use("/events", eventsRouter);
app.use("/ticket-types", ticketTypesRouter);
app.use("/search", searchRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Internal Server Error");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
