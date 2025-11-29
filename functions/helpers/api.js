const axios = require("axios");

module.exports = new axios.create({
  baseURL: "https://digi-api.com/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});
