import express from "express";
import cors from "cors";
import helmet from "helmet";
import { config } from "./config/env";
import invoiceRoutes from "./routes/invoiceRoutes";

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

app.use(
  cors({
    origin: (
      origin: string | undefined,
      callback: (_err: Error | null, _allow?: boolean) => void,
    ) => {
      if (!origin || config.allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  }),
);

app.use("/", invoiceRoutes);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
