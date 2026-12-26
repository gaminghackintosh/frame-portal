<script lang="ts">
  import { asset, resolve } from "$app/paths";
</script>

<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <a class="wordmark" href={resolve("/")}>
        <img
          src={asset("web-app-manifest-192x192.png")}
          alt=""
          width="32"
          height="32"
        />
        <span>frame-portal</span>
      </a>
      <p class="footer-tag">Live Svelte 5 components across iframe seams</p>
    </div>
    <nav class="footer-links" aria-label="Footer">
      <a href={resolve("/")}>Home</a>
      <a href={`${resolve("/docs")}/`}>Docs</a>
      <a href={`${resolve("/api")}/`}>API</a>
      <a href={`${resolve("/playground")}/`}>Playground</a>
      <a
        href="https://www.npmjs.com/package/frame-portal"
        rel="noopener noreferrer"
      >
        npm
      </a>
    </nav>
    <div class="footer-meta">
      <span class="footer-copy">© 2026 marivessence · MIT</span>
      <a
        class="footer-github-link"
        href="https://github.com/gaminghackintosh/frame-portal"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub repository"
      >
        <svg
          class="footer-github-logo"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.112.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.385-1.333-1.755-1.333-1.755-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.24 1.84 1.24 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.335-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.123-.303-.536-1.525.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.4 3.003-.405 1.02.005 2.046.14 3.003.405 2.29-1.552 3.297-1.23 3.297-1.23.655 1.65.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.286 0 .32.216.694.825.576C20.565 21.796 24 17.297 24 12c0-6.63-5.37-12-12-12z"
          />
        </svg>
      </a>
    </div>
  </div>
</footer>

<style>
  .site-footer {
    width: min(1120px, calc(100% - 40px));
    margin: 0 auto;
    border-top: 1px solid var(--line);
  }

  .footer-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 24px;
    width: 100%;
    padding: 32px 0 48px;

    .footer-brand {
      .wordmark {
        display: flex;
        align-items: center;
        gap: 8px;
        color: inherit;
        font-size: 1.15rem;
        font-weight: 800;
        letter-spacing: -0.02em;
        text-decoration: none;

        img {
          display: block;
          border-radius: 6px;
        }
      }

      .footer-tag {
        margin: 6px 0 0;
        color: var(--faint);
        font-size: 0.85rem;
      }
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 20px;

      a {
        padding: 8px 0;
        color: var(--muted);
        font-size: 0.9rem;
        font-weight: 600;
        text-decoration: none;

        &:hover {
          color: var(--accent-ink);
        }
      }
    }

    .footer-meta {
      display: flex;
      align-items: center;
      gap: 16px;

      .footer-copy {
        margin: 0;
        color: var(--faint);
        font-size: 0.82rem;
      }

      .footer-github-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 6px;
        color: var(--muted);

        &:hover {
          color: var(--accent-ink);
        }

        .footer-github-logo {
          display: block;
          width: 20px;
          height: 20px;
          fill: currentColor;
        }
      }
    }
  }

  @media (max-width: 800px) {
    .footer-inner {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 16px 24px;

      .footer-brand {
        grid-column: 1;
        grid-row: 1;
      }

      .footer-links {
        grid-column: 1 / -1;
        grid-row: 2;
      }

      .footer-meta {
        grid-column: 2;
        grid-row: 1;
      }
    }
  }

  @media (max-width: 560px) {
    .site-footer {
      width: calc(100% - 32px);

      .footer-inner {
        grid-template-columns: minmax(0, 1fr);
        justify-items: center;
        gap: 20px;
        padding: 28px 0 36px;
        text-align: center;

        .footer-brand,
        .footer-links,
        .footer-meta {
          grid-column: auto;
          grid-row: auto;
        }

        .footer-brand .footer-tag {
          max-width: 32ch;
          line-height: 1.5;
        }

        .footer-links {
          gap: 4px 20px;

          a {
            font-size: small;
          }
        }

        .footer-meta {
          justify-content: center;
        }
      }
    }
  }
</style>
