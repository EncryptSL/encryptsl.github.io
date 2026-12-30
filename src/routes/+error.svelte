<script lang="ts">
    import { resolve } from "$app/paths";
    import { page } from "$app/state";
    import { onMount } from "svelte";

    let isRestoredFromCache = $state(false);
    let canGoBack = $state(false);

    const homeHref = resolve("/");
    const linksHref = resolve("/links");

    function goBack() {
        if (typeof window !== "undefined" && window.history.length > 1) {
            window.history.back();
        }
    }

    onMount(() => {
        canGoBack = window.history.length > 1;

        const handlePageShow = (event: PageTransitionEvent) => {
            isRestoredFromCache = event.persisted;
            canGoBack = window.history.length > 1;
        };

        window.addEventListener("pageshow", handlePageShow);
        return () => {
            window.removeEventListener("pageshow", handlePageShow);
        };
    });
</script>

<svelte:head>
    <title>{page.status} — Page not found</title>
    {#if page.status >= 400}
        <meta name="robots" content="noindex" />
    {/if}
</svelte:head>

<main class="error-shell">
    <section class="error-card" aria-labelledby="error-title">
        <p class="error-code">{page.status}</p>
        <h1 id="error-title">
            {page.status === 404 ? "This page not found" : "Something is wrong"}
        </h1>
        <p class="error-copy">
            {page.error?.message ||
                "The requested path does not exist or has been moved."}
        </p>
        <code class="error-path">{page.url.pathname}</code>

        <div class="error-actions">
            <a href={homeHref} class="error-action error-action--primary">
                Back to home
            </a>
            <a href={linksHref} class="error-action error-action--secondary">
                Linktree
            </a>
        </div>
    </section>
</main>

<style>
    .error-shell {
        min-height: 70dvh;
        display: grid;
        place-items: center;
        padding: 2rem 1rem;
        background: #1f518f;
        color: #e8f1fb;
    }

    .error-card {
        width: min(100%, 34rem);
        padding: 2rem;
        background: #163c6b;
        border: 1px solid #cfe2f7;
        border-radius: 0;
    }

    .error-code {
        margin: 0 0 0.5rem;
        font-size: 0.875rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #cfe2f7;
    }

    h1 {
        margin: 0 0 0.75rem;
        font-size: clamp(1.5rem, 3vw, 2.25rem);
        line-height: 1.15;
    }

    .error-copy {
        margin: 0 0 1rem;
        color: #e8f1fb;
    }

    .error-path {
        display: block;
        margin-bottom: 1.5rem;
        padding: 0.65rem 0.75rem;
        background: #1f518f;
        border: 1px solid rgba(207, 226, 247, 0.35);
        border-radius: 0;
        overflow-wrap: anywhere;
        font-size: 0.875rem;
    }

    .error-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
    }
    .error-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
    }

    .error-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.7rem 1.15rem;
        border-radius: 0;
        border: 1px solid #cfe2f7;
        font: inherit;
        font-weight: 600;
        line-height: 1.2;
        text-decoration: none;
        cursor: pointer;
        transition:
            background-color 150ms ease,
            color 150ms ease,
            border-color 150ms ease;
    }

    .error-action--primary {
        background: #e8f1fb;
        color: #163c6b;
    }

    .error-action--secondary {
        background: transparent;
        color: #e8f1fb;
    }

    .error-action:hover,
    .error-action:focus-visible {
        background: #cfe2f7;
        color: #163c6b;
        outline: none;
    }
</style>
