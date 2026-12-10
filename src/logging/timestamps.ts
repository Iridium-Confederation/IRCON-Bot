import { format } from "util";

type ConsoleMethod = "log" | "info" | "warn" | "error";

// Prefix every console line with an ISO-8601 timestamp so container output is
// timestamped by the app itself (for shipping to log aggregators).
for (const method of ["log", "info", "warn", "error"] as ConsoleMethod[]) {
  const original = console[method].bind(console);
  console[method] = (...args: unknown[]) => {
    const prefix = `${new Date().toISOString()} `;
    original(
      format(...args)
        .split("\n")
        .map((line) => prefix + line)
        .join("\n")
    );
  };
}

// Node's default fatal-error output bypasses console. Handle it here so it is
// timestamped too, then exit with the same code (1) as the default behaviour.
process.on("uncaughtException", (error, origin) => {
  console.error(`${origin}:`, error);
  process.exit(1);
});
process.on("unhandledRejection", (reason) => {
  console.error("unhandledRejection:", reason);
  process.exit(1);
});
