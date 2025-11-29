require("dotenv").config();
const express = require("express");
const app = express();

const cors = require("cors");
const corsOptions = {
  origin: "*",
  methods: ["GET"],
  allowHeaders: ["Content-Type"],
  maxAge: 600,
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const digimon_router = require("./functions/digimon_router");
app.use("/digimon", digimon_router);

app.listen(process.env.PORT, "0.0.0.0", () => {
  console.log(`app is running on ${process.env.PORT} `);
});
