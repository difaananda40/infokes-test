import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { DefaultLogger, LogWriter } from "drizzle-orm/logger";

class MyLogWriter implements LogWriter {
  write(message: string) {
    console.log(`[DRIZZLE DEBUG]: ${message}`);
  }
}

const logger = new DefaultLogger({ writer: new MyLogWriter() });

const queryClient = postgres(process.env.DATABASE_URL!, {
  prepare: false,
});

export const db = drizzle(queryClient, {
  schema,
  logger,
});
