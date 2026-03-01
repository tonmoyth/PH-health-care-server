import express, { Application, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { indexRoutes } from "./routes";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { notFound } from "./app/middlewares/notFound";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./app/lib/auth";
import path from "path";
import { envVers } from "./config/env";
import { PaymentController } from "./app/modules/payment/payment.controller";

const app: Application = express();

app.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  PaymentController.handleStripeWebhookEvent,
);

app.use(
  cors({
    origin: [envVers.FRONTEND_URL, envVers.BETTER_AUTH_URL],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.set("view engine", "ejs");
app.set("views", path.resolve(process.cwd(), "src/app/tampletes"));

app.use("/api/auth/", toNodeHandler(auth));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", indexRoutes);

app.get("/", async (req: Request, res: Response) => {
  // throw new AppError(
  //   400,
  //   "This is a test error to check the global error handler. Please ignore it.",
  //   "",
  // );
  res.send("hello , PH-health care");
});

app.use(globalErrorHandler);
app.use(notFound);

export default app;
