import express, { Application, Request, Response } from "express";
import { indexRoutes } from "./routes";

const app: Application = express();

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use("/api/v1", indexRoutes);

app.get("/", async (req: Request, res: Response) => {
  res.send("hello , PH-health care");
});

export default app;
