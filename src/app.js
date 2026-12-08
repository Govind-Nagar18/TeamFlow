import express from "express";
import loggerMiddleware from "./middleware/logger.middleware.js";

const app = express();

app.use(loggerMiddleware);

export default app; 