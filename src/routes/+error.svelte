<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import { page } from "$app/state";
  import SiteFooter from "./_components/SiteFooter.svelte";

  const logoUrl = asset("web-app-manifest-192x192.png");
  const errorLabel = $derived(page.status === 404 ? "NOT FOUND" : "ERROR");
  const errorMessage = $derived(
    page.status === 404
      ? "The requested route is outside the current map."
      : "Something interrupted this request.",
  );
</script>

<svelte:head>
  <title>{page.status} · {errorLabel} — frame-portal</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<main class="error-page">
  <header class="error-header">
    <a class="error-brand" href={resolve("/")} aria-label="Return to frame-portal home">
      <img src={logoUrl} alt="" width="28" height="28" />
      <span>frame-portal</span>
    </a>

    <nav class="error-nav" aria-label="Primary">
      <a href={`${resolve("/")}#demo`}>Demo</a>
      <a href={`${resolve("/docs")}/`}>Docs</a>
      <a href={`${resolve("/api")}/`}>API</a>
      <a href={`${resolve("/playground")}/`}>Playground</a>
    </nav>

    <div class="error-meta">{page.status} · {errorLabel.toLowerCase()}</div>
  </header>

  <div class="error-layout">
    <div class="error-diagnostic" aria-hidden="true">
      <span>diagnostic / {page.status}</span>
      <span>route unavailable</span>
      <span>request interrupted</span>
    </div>

    <section class="error-card" aria-labelledby="error-title">
      <div class="error-card__chrome">
        <span></span><span></span><span></span>
        <code>frame-portal://error</code>
      </div>

      <div class="error-badge">STATUS {page.status} · {errorLabel}</div>
      <h1 id="error-title">signal<br />lost</h1>
      <code class="error-path">{page.url.pathname}</code>

      <div class="error-art" aria-hidden="true">
        <div class="error-art__frame error-art__frame--source">
          <span>frame A</span>
        </div>
        <div class="error-art__seam"></div>
        <div class="error-art__frame error-art__frame--destination">
          <span>frame B</span>
        </div>
        <div class="error-art__note">
          <i></i><i></i><i></i>
        </div>
        <span class="error-art__marker">?</span>
      </div>

      <p class="error-message">{errorMessage}</p>
      <p class="error-caption">The system is intact. This route is not.</p>

      <div class="error-actions">
        <a class="error-button error-button--primary" href={resolve("/")}>return to demo</a>
        <a class="error-button error-button--secondary" href={`${resolve("/docs")}/`}>
          read the docs
        </a>
      </div>

      <div class="error-card__footer">frame-portal / system notice / {new Date().getFullYear()}</div>
    </section>

    <aside class="error-assist">
      <span class="error-assist__eyebrow">navigation assist</span>
      <p class="error-assist__copy">The address exists outside this frame.</p>
      <nav class="error-assist__links" aria-label="Suggested destinations">
        <a href={resolve("/")}>demo</a>
        <a href={`${resolve("/api")}/`}>api</a>
        <a href={`${resolve("/playground")}/`}>playground</a>
      </nav>
      <p class="error-assist__note">
        Check the address, or use one of the local destinations to continue exploring frame-portal.
      </p>
      <code class="error-assist__status">
        {page.status === 404 ? "route not found" : "request failed"}
      </code>
    </aside>
  </div>

  <footer class="error-statusbar">
    <span>error / {page.status}</span>
    <code>{page.url.pathname}</code>
    <span>frame-portal · svelte 5</span>
  </footer>

  <SiteFooter />
</main>

<style>
  .error-page {
    --error-ink: var(--ink);
    --error-muted: var(--muted);
    --error-line: var(--line);
    --error-accent: var(--accent-ink);

    position: relative;
    isolation: isolate;
    display: flex;
    min-height: 100svh;
    flex-direction: column;
    overflow: hidden;
    background:
      radial-gradient(circle at 76% 18%, var(--accent-soft), transparent 29%),
      linear-gradient(145deg, var(--page-bg), var(--frame-bg));
    color: var(--error-ink);
    letter-spacing: 0.01em;
  }

  .error-page::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    background-image:
      linear-gradient(var(--grid-line) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
    background-size: 32px 32px;
    content: "";
    opacity: 0.22;
    pointer-events: none;
  }

  .error-page a {
    color: inherit;
    text-decoration: none;
  }

  .error-page a:focus-visible {
    outline: 2px solid var(--error-accent);
    outline-offset: 4px;
  }

  .error-header,
  .error-statusbar {
    position: relative;
    z-index: 1;
    display: grid;
    width: min(1440px, 100%);
    margin: 0 auto;
    padding: 0 24px;
    align-items: center;
  }

  .error-header {
    min-height: 64px;
    grid-template-columns: minmax(180px, 1fr) auto minmax(150px, 1fr);
    gap: 24px;
    border-bottom: 1px solid var(--error-line);
    background: color-mix(in srgb, var(--panel) 46%, transparent);
  }

  .error-brand {
    display: inline-flex;
    width: fit-content;
    align-items: center;
    gap: 9px;
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: -0.04em;
  }

  .error-brand img {
    display: block;
    border-radius: 6px;
  }

  .error-nav {
    display: flex;
    align-items: center;
    gap: 22px;
  }

  .error-nav a,
  .error-assist__links a {
    color: var(--error-muted);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    transition: color 150ms ease;
  }

  .error-nav a:hover,
  .error-assist__links a:hover {
    color: var(--error-accent);
  }

  .error-meta {
    justify-self: end;
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .error-layout {
    position: relative;
    display: grid;
    width: min(1440px, 100%);
    min-height: 560px;
    flex: 1;
    margin: 0 auto;
    grid-template-columns: minmax(0, 0.78fr) minmax(340px, 0.92fr) minmax(0, 1.3fr);
    align-items: center;
  }

  .error-layout::before,
  .error-layout::after {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--error-line);
    content: "";
    opacity: 0.8;
  }

  .error-layout::before {
    left: 27%;
  }

  .error-layout::after {
    right: 27%;
  }

  .error-diagnostic {
    display: flex;
    align-self: start;
    flex-direction: column;
    gap: 8px;
    padding: 22px 24px;
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.66rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .error-card {
    position: relative;
    z-index: 1;
    width: min(380px, calc(100% - 32px));
    justify-self: center;
    padding: 20px 24px 16px;
    border: 1px solid var(--error-line);
    border-radius: 16px;
    background: var(--panel);
    box-shadow: var(--card-shadow);
    transform: rotate(0.7deg);
  }

  .error-card__chrome {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: -20px -24px 18px;
    padding: 10px 15px;
    border-bottom: 1px solid var(--error-line);
    border-radius: 16px 16px 0 0;
    background: var(--frame-bg);
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.62rem;
  }

  .error-card__chrome span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }

  .error-card__chrome span:nth-child(2) {
    background: var(--status);
  }

  .error-card__chrome span:nth-child(3) {
    background: var(--reject);
  }

  .error-card__chrome code {
    margin-left: auto;
  }

  .error-badge {
    color: var(--error-accent);
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.12em;
  }

  .error-card h1 {
    margin: 10px 0 8px;
    font-family: var(--font-serif);
    font-size: clamp(3.6rem, 6vw, 5rem);
    font-style: italic;
    font-weight: 400;
    letter-spacing: -0.08em;
    line-height: 0.82;
  }

  .error-path {
    display: block;
    margin-bottom: 14px;
    overflow: hidden;
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .error-art {
    position: relative;
    display: flex;
    height: 160px;
    align-items: stretch;
    overflow: hidden;
    border: 1px solid var(--error-line);
    border-radius: 10px;
    background: var(--frame-bg);
  }

  .error-art__frame {
    display: flex;
    width: 50%;
    align-items: flex-start;
    justify-content: center;
    padding-top: 16px;
    background-image: linear-gradient(var(--error-line) 1px, transparent 1px);
    background-size: 100% 24px;
    color: var(--faint);
    font-family: var(--font-mono);
    font-size: 0.58rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .error-art__frame--destination {
    background-color: var(--panel);
  }

  .error-art__seam {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 2px;
    background: var(--error-line);
  }

  .error-art__seam::after {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 10px;
    height: 10px;
    border: 2px solid var(--panel);
    border-radius: 50%;
    background: var(--error-accent);
    content: "";
    transform: translate(-50%, -50%);
  }

  .error-art__note {
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    width: 76px;
    height: 52px;
    align-items: flex-start;
    gap: 5px;
    padding: 10px;
    border: 1px solid var(--accent-line);
    border-radius: 7px;
    background: var(--panel);
    box-shadow: var(--card-shadow);
    transform: translate(-50%, -50%) rotate(-7deg);
  }

  .error-art__note i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--accent);
  }

  .error-art__note i:nth-child(2) {
    background: var(--status);
  }

  .error-art__note i:nth-child(3) {
    background: var(--reject);
  }

  .error-art__marker {
    position: absolute;
    right: 12px;
    bottom: 10px;
    display: grid;
    width: 23px;
    height: 23px;
    place-items: center;
    border: 1px solid var(--accent-line);
    border-radius: 50%;
    background: var(--panel);
    color: var(--error-accent);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 700;
  }

  .error-message {
    margin: 14px 0 3px;
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1.4;
  }

  .error-caption {
    margin: 0;
    color: var(--error-muted);
    font-size: 0.8rem;
    line-height: 1.45;
  }

  .error-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 18px;
  }

  .error-button {
    padding: 8px 0;
    border-bottom: 1px solid currentColor;
    font-size: 0.76rem;
    font-weight: 700;
  }

  .error-button--primary {
    color: var(--error-accent) !important;
  }

  .error-button--secondary {
    color: var(--error-muted) !important;
  }

  .error-button:hover {
    border-color: transparent;
  }

  .error-card__footer {
    margin-top: 16px;
    padding-top: 9px;
    border-top: 1px dashed var(--error-line);
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.58rem;
  }

  .error-assist {
    display: flex;
    height: 100%;
    flex-direction: column;
    justify-content: flex-end;
    padding: 24px 32px 36px;
  }

  .error-assist__eyebrow {
    margin-bottom: auto;
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .error-assist__copy {
    max-width: 16ch;
    margin: 0 0 18px;
    font-family: var(--font-serif);
    font-size: clamp(1.4rem, 2.3vw, 2rem);
    font-style: italic;
    line-height: 1.2;
  }

  .error-assist__links {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-bottom: 18px;
  }

  .error-assist__note,
  .error-assist__status {
    max-width: 34ch;
    margin: 0;
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.66rem;
    line-height: 1.55;
  }

  .error-assist__status {
    margin-top: 8px;
  }

  .error-statusbar {
    min-height: 40px;
    grid-template-columns: 1fr 1fr 1fr;
    border-top: 1px solid var(--error-line);
    color: var(--error-muted);
    font-family: var(--font-mono);
    font-size: 0.62rem;
  }

  .error-statusbar code {
    justify-self: center;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .error-statusbar span:last-child {
    justify-self: end;
  }

  @media (max-width: 900px) {
    .error-header {
      grid-template-columns: minmax(150px, 1fr) auto;
      gap: 16px;
    }

    .error-nav {
      grid-column: 1 / -1;
      grid-row: 2;
      padding-bottom: 14px;
    }

    .error-meta {
      grid-column: 2;
      grid-row: 1;
    }

    .error-layout {
      grid-template-columns: minmax(0, 0.65fr) minmax(320px, 1fr) minmax(0, 0.8fr);
    }

    .error-assist {
      padding-right: 20px;
      padding-left: 20px;
    }
  }

  @media (max-width: 700px) {
    .error-header {
      padding: 14px 18px 0;
      grid-template-columns: 1fr auto;
    }

    .error-nav {
      width: 100%;
      gap: 16px;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .error-nav::-webkit-scrollbar {
      display: none;
    }

    .error-nav a {
      flex: 0 0 auto;
    }

    .error-layout {
      display: flex;
      min-height: 0;
      flex-direction: column;
      align-items: center;
      padding: 18px 0 24px;
    }

    .error-layout::before,
    .error-layout::after {
      display: none;
    }

    .error-diagnostic {
      align-self: stretch;
      gap: 5px;
      padding: 0 22px;
      font-size: 0.6rem;
    }

    .error-card {
      width: min(380px, calc(100% - 36px));
      margin: 22px 0;
      padding: 18px 20px 15px;
      transform: none;
    }

    .error-card__chrome {
      margin: -18px -20px 16px;
    }

    .error-card h1 {
      font-size: clamp(3.6rem, 17vw, 4.8rem);
    }

    .error-assist {
      width: min(380px, calc(100% - 44px));
      height: auto;
      padding: 0 0 12px;
    }

    .error-assist__eyebrow {
      margin-bottom: 16px;
    }

    .error-assist__copy {
      max-width: 25ch;
      font-size: 1.35rem;
    }

    .error-statusbar {
      min-height: 42px;
      grid-template-columns: 1fr auto;
      padding: 0 16px;
      font-size: 0.56rem;
    }

    .error-statusbar code {
      display: none;
    }

    .error-statusbar span:last-child {
      justify-self: end;
    }
  }

  @media (max-width: 380px) {
    .error-nav {
      gap: 12px;
    }

    .error-nav a {
      font-size: 0.62rem;
    }

    .error-card {
      width: calc(100% - 24px);
      padding-right: 15px;
      padding-left: 15px;
    }

    .error-card__chrome {
      margin-right: -15px;
      margin-left: -15px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .error-nav a,
    .error-assist__links a {
      transition: none;
    }
  }
</style>
