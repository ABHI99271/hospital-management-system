import { Worker } from "bullmq";
import redis from "../config/redis.js";

const emailWorker = new Worker(
    "emailQueue",
    async (job) => {
        console.log("Processing job:", job.name);
        console.log("Job data:", job.data);

        return {
            success: true,
        };
    },
    {
        connection: redis,
    }
);

emailWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed successfully`);
});

emailWorker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err.message);
});

export default emailWorker;