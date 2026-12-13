import cors from "cors";
import "dotenv/config";
import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(cors({ origin: process.env.WEB_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "iWorkRemote LMS API" });
});

app.listen(port, () => {
  console.log(`iWorkRemote LMS API listening on http://localhost:${port}`);
});
