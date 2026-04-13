import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { folderModule } from "./modules/folder";

const app = new Elysia().use(cors()).use(folderModule).listen({
  port: 4000,
  hostname: "0.0.0.0",
});

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
