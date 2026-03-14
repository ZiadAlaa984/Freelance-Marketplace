import express from "express";
import dotenv from "dotenv";
import projectRouter from "./routes/project.route.js";
import authRouter from "./routes/auth.router.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import userRouter from "./routes/user.router.js";
import offerRouter from "./routes/offer.route.js";

// load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Router 
app.use("/api/projects", projectRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/offers", offerRouter);


// Global Error Handler
app.use(globalErrorHandler);

export default app;