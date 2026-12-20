import type { RequestHandler } from "./$types";
import { resolve } from "$app/paths";

export const prerender = true;

export const GET: RequestHandler = ({ url }) =>
  new Response(
    [
      "User-agent: *",
      "Allow: /",
      "",
      `Sitemap: ${new URL(resolve("/sitemap.xml"), url).href}`,
      "",
    ].join("\n"),
    {
      headers: {
        "cache-control": "public, max-age=3600",
        "content-type": "text/plain; charset=utf-8",
      },
    },
  );
