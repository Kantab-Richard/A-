import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";
import { ensureBootstrapAdmin } from "./services/bootstrap.service.js";

async function bootstrap() {
 await connectDatabase();
  console.log("Database connected");

  await ensureBootstrapAdmin();
  console.log("Bootstrap admin ensured");

  const app = createApp();
  app.listen(env.PORT, () => {
    console.log(`A+ backend running on http://localhost:${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start backend", error);
  process.exit(1);
});
