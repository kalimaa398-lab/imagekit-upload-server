require("dotenv").config();

const express = require("express");
const cors = require("cors");
const ImageKit = require("imagekit");

const app = express();

app.use(cors());
app.use(express.json());

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

app.get("/auth", (req, res) => {
  const result = imagekit.getAuthenticationParameters();
  res.json(result);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});