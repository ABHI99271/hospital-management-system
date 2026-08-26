import express from "express";
import cors from "cors";
import helmet from "helmet";
import redis from "./config/redis.js";
import emailQueue from "./queues/email.queue.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Hospital Management API is running",
  });
});

app.get("/redis-test", async (req, res) => {
  try {
    const result = await redis.ping();

    res.json({
      redis: result,
      message: "Redis is connected successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Redis connection failed",
    });
  }
});



app.post("/queue-test", async (req, res) => {
  try {
    const job = await emailQueue.add("testEmail", {
      to: "test@example.com",
      subject: "Hospital Management Test",
      message: "BullMQ is working!",
    });

    res.json({
      message: "Job added successfully",
      jobId: job.id,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to add job",
    });
  }
});

export default app;