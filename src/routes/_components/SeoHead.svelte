<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import { page } from "$app/state";

  let {
    title,
    description,
    noindex = false,
    softwareSourceCode = false,
  }: {
    title: string;
    description: string;
    noindex?: boolean;
    softwareSourceCode?: boolean;
  } = $props();

  const canonicalPath = $derived(
    page.route.id === "/" ? resolve("/") : `${resolve(page.route.id ?? "/")}/`,
  );
  const canonicalUrl = $derived(new URL(canonicalPath, page.url.href).href);
  const socialImageUrl = $derived(
    new URL(asset("web-app-manifest-512x512.png"), page.url.href).href,
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content="frame-portal" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={socialImageUrl} />
  <meta property="og:image:alt" content="frame-portal application icon" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={socialImageUrl} />
  <meta name="twitter:image:alt" content="frame-portal application icon" />
  {#if noindex}
    <meta name="robots" content="noindex, nofollow" />
  {/if}
  {#if softwareSourceCode}
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        "name": "frame-portal",
        "codeRepository": "https://github.com/gaminghackintosh/frame-portal",
        "programmingLanguage": ["TypeScript", "Svelte"],
        "runtimePlatform": "Svelte 5",
        "license": "https://opensource.org/licenses/MIT"
      }
    </script>
  {/if}
</svelte:head>
