<script>
    import { resolve } from "$app/paths";
    import { year } from "$lib/age";
    import linksData from "$lib/data/social.yml";
</script>

<svelte:head>
    <title>EncryptSL - Linktree</title>
    <meta name="description" content="Welcome on Linktree page" />
    <link rel="canonical" href="https://encryptsl.github.io/links" />
    <meta property="og:title" content="EncryptSL - Linktree" />
</svelte:head>

<main class="linktree-page">
    <div class="linktree-container">
        <header class="linktree-profile">
            <img
                src="https://avatars.githubusercontent.com/u/9441083?v=4&size=500"
                alt="EncryptSL avatar"
                class="linktree-avatar"
            />

            <h1 class="linktree-name">EncryptSL</h1>
            <p class="linktree-handle">@encryptsl</p>
            <p class="linktree-bio">Software developer</p>
        </header>

        <nav class="linktree-links" aria-label="main links">
            {#each linksData.links as link}
                <a
                    href={link.link}
                    target="_blank"
                    rel="noreferrer"
                    class="linktree-link"
                    class:linktree-link--featured={link.featured}
                >
                    <span class="linktree-link-content">
                        <span class="linktree-link-icon">
                            <i class={link.icon}></i>
                        </span>
                        <span class="linktree-link-text">
                            <span class="linktree-link-title">
                                {link.title}
                            </span>
                            {#if link.subtitle}
                                <span class="linktree-link-subtitle">
                                    {link.subtitle}
                                </span>
                            {/if}
                        </span>
                    </span>
                    <span class="linktree-link-arrow" aria-hidden="true">
                        ↗
                    </span>
                </a>
            {/each}

            <a href={resolve("/")} class="linktree-link linktree-link--primary">
                <span class="linktree-link-content">
                    <span class="linktree-link-icon">
                        <i class="fab fa-readme"></i>
                    </span>
                    <span class="linktree-link-text">
                        <span class="linktree-link-title">Portfolio</span>
                        <span class="linktree-link-subtitle">
                            Personal Website
                        </span>
                    </span>
                </span>
                <span class="linktree-link-arrow" aria-hidden="true">→</span>
            </a>
        </nav>

        <footer class="linktree-footer">
            By <strong>EncryptSL</strong> © <span id="year">{year}</span>
        </footer>
    </div>
</main>
