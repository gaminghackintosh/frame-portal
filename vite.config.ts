import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

const basePath = process.env.BASE_PATH ?? "";
if (basePath && (!basePath.startsWith("/") || basePath.endsWith("/"))) {
  throw new Error("BASE_PATH must start with / and must not end with /");
}

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({ fallback: "404.html" }),
      paths: {
        base: basePath as "" | `/${string}`,
        origin: "https://gaminghackintosh.github.io",
      },
    }),
  ],
});
