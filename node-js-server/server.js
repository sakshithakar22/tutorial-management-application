const express = require("express");
// const bodyParser = require("body-parser"); /* deprecated */
const cors = require("cors");

const app = express();

// const path = __dirname + '/app/views/';
// app.use(express.static(path));

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

// parse requests of content-type - application/json
app.use(express.json());  /* bodyParser.json() is deprecated */

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));   /* bodyParser.urlencoded() is deprecated */

const db = require("./app/models");

// // drop the table if it already exists
// db.sequelize.sync({ force: true }).then(() => {
//   console.log("Drop and re-sync db.");
// });

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkoder application." });
});

require("./app/routes/turorial.routes")(app);

// set port, listen for requests
const PORT = process.env.PORT || 8080;

async function startServer() {
  try {
    await db.sequelize.sync();
  } catch (error) {
    console.error(
      "Unable to connect to MySQL. Check that MySQL is running and app/config/db.config.js is correct.",
      error
    );
    process.exitCode = 1;
    return;
  }

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
  });
}

startServer();
