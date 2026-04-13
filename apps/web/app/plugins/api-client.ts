// apps/web/plugins/api.ts
import { treaty } from "@elysiajs/eden";
import type { App } from "api";

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();

  const baseURL = config.public.apiBase as string;

  if (!baseURL) {
    throw new Error("API Base URL is not defined in environment variables");
  }

  const apiClient = treaty<App>(baseURL);

  return {
    provide: {
      apiClient,
    },
  };
});
