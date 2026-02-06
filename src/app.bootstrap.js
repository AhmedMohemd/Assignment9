import express from "express";
import { NODE_ENV, PORT } from "../config/config.service.js";
import { connectDB } from "./DB/connection.db.js";
import { usersRouter, notesRouter } from "./modules/index.js";
async function bootstrap() {
  const app = express();
  app.use(express.json());
  await connectDB();
  app.get("/", (req, res) => res.send("Hello World"));
  app.use("/users", usersRouter);
  app.use("/notes", notesRouter);
  app.use("{/*dum}", (req, res, next) => {
    return res.status(404).json({ message: "Invalid application routing" });
  });
  app.use((error, req, res, next) => {
    const status = error.cause?.status ?? 500;
    return res.status(status).json({
      error_message:
        status === 500
          ? "Something went wrong"
          : (error.message ?? "Something went wrong"),
      stack: NODE_ENV === "development" ? error.stack : undefined,
    });
  });
  app.listen(PORT, () =>
    console.log(`Server is running on http://localhost:${PORT}`),
  );
}
export default bootstrap;
