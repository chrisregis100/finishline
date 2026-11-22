export class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AppError";
  }
}

export function errorMessage(error: unknown, fallback = "Something went wrong. Try again.") {
  if (error instanceof AppError) return error.message;
  if (error instanceof Error && error.message && !error.message.includes("Failed query")) {
    return error.message;
  }
  return fallback;
}
