import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectToDatabase } from "./db/connectToDatabase.js";

async function startServer() {
  await connectToDatabase();

  app.listen(env.port, () => {
    console.log(`Backend listening on http://localhost:${env.port}`);
  });
}

startServer().catch((error: unknown) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});
