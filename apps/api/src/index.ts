import { randomUUID } from "node:crypto";
import cors from "cors";
import "dotenv/config";
import express, { type ErrorRequestHandler, type Request, type RequestHandler } from "express";

const port = Number(process.env.PORT ?? 3000);
const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:5173";
const requestIds = new WeakMap<Request, string>();

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

const app = express();

const requestContext: RequestHandler = (request, response, next) => {
  const requestId = randomUUID();
  const startedAt = Date.now();

  requestIds.set(request, requestId);
  response.setHeader("x-request-id", requestId);
  response.on("finish", () => {
    console.info(
      JSON.stringify({
        level: "info",
        event: "http_request",
        requestId,
        method: request.method,
        path: request.path,
        statusCode: response.statusCode,
        durationMs: Date.now() - startedAt,
      }),
    );
  });

  next();
};

app.use(requestContext);
app.use(cors({ origin: webOrigin }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "iWorkRemote LMS" });
});

app.use((request, response) => {
  response.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: "The requested route was not found.",
      requestId: requestIds.get(request),
    },
  });
});

const errorHandler: ErrorRequestHandler = (error, request, response) => {
  const statusCode =
    typeof error?.status === "number" && error.status >= 400 && error.status < 600
      ? error.status
      : 500;
  const isClientError = statusCode < 500;
  const requestId = requestIds.get(request);

  console.error(
    JSON.stringify({
      level: "error",
      event: "request_error",
      requestId,
      statusCode,
      errorName: error instanceof Error ? error.name : "UnknownError",
    }),
  );

  response.status(statusCode).json({
    error: {
      code: statusCode === 400 ? "INVALID_REQUEST" : "INTERNAL_ERROR",
      message: isClientError
        ? "The request could not be processed."
        : "An unexpected error occurred.",
      requestId,
    },
  });
};

app.use(errorHandler);

app.listen(port, "0.0.0.0", () => {
  console.info(JSON.stringify({ level: "info", event: "api_started", port }));
});
