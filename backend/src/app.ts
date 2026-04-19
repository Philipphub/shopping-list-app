import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { itemRoutes } from "./routes/itemRoutes.js";

export const app = express();

app.use(
  cors({
    origin: env.clientOrigin,
  }),
);

app.use(express.json());

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.use("/items", itemRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
