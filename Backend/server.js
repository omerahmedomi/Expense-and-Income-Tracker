import express from "express";
import { PORT } from "./config/env.js";
import connectToDatabase from "./database/mongodb.js";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

app.use('/api/v1/auth',authRoutes)

app.use(errorMiddleware)

app.listen(PORT || 6000, async () => {
  console.log(`Server running on port ${PORT}`);
  await connectToDatabase();
});
