import type { RequestHandler } from "./$types";
import { resolve } from "$app/paths";

export const prerender = true;

const publicPaths = ["/", "/docs", "/api", "/playground"] as const;

export const GET: RequestHandler = ({ url }) => {
  const urls = publicPaths
    .map((path) => {
      const location = path === "/" ? resolve(path) : `${resolve(path)}/`;
      return `  <url><loc>${new URL(location, url).href}</loc></url>`;
    })
    .join("\n");
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "cache-control": "public, max-age=3600",
      "content-type": "application/xml; charset=utf-8",
    },
  });
};
