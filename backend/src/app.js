import express from "express";
import { createServer } from "node:http";
import mongoose from "mongoose";
import cors from "cors";

import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routers/users.routers.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", process.env.PORT || 8080);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

// Routes
app.use("/api/v1/users", userRoutes);

app.get("/home", (req, res) => {
  return res.json({ hello: "World" });
});

const start = async () => {
  try {
    const connectionDb = await mongoose.connect("mongodb+srv://afreenpinjari116_db_user:tBTQgasmqhTl86a2@cluster0.9hhyzg1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"); 
    console.log(`Mongo Connection DB Host: ${connectionDb.connection.host}`);

    server.listen(app.get("port"), () => {
      console.log(`APP IS LISTENING ON PORT ${app.get("port")}`);
    });
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  }
};

start();



//  const connectionDb = await mongoose.connect("mongodb+srv://afreenpinjari116_db_user:tBTQgasmqhTl86a2@cluster0.9hhyzg1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"); 

