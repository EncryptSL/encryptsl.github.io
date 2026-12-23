<script lang="ts">
    import { resolve } from "$app/paths";
    import { page } from "$app/state";
    import menu from "$lib/data/menu.yml";

    type ResolvedRoute = Parameters<typeof resolve>[0];

    type MenuLink = {
        title: string;
        link: string;
        icon?: string;
        class?: string;
    };

    let isOpen = $state(false);

    function toggleMenu() {
        isOpen = !isOpen;
    }

    function closeMenu() {
        isOpen = false;
    }

    function isExternal(href: string): boolean {
        return /^https?:\/\//i.test(href);
    }

    function resolveLink(href?: string | null): string {
        if (!href) return resolve("/");
        if (isExternal(href)) return href;

        const pathname = (
            href.startsWith("/") ? href : `/${href}`
        ) as ResolvedRoute;
        return resolve(pathname);
    }

    function isLinkActive(resolvedHref: string): boolean {
        const home = resolve("/");
        if (resolvedHref === home) {
            return page.url.pathname === home;
        }
        return (
            page.url.pathname === resolvedHref ||
            page.url.pathname.startsWith(`${resolvedHref}/`)
        );
    }

    function getLinkClass(link: MenuLink): string {
        const custom = typeof link.class === "string" ? link.class.trim() : "";
        return custom ? `nav-link ${custom}` : "nav-link";
    }
</script>

<header class="navbar" id="top-nav">
    <div class="navbar-inner">
        <!-- Logo / Iniciály vlevo -->
        <a href={resolve("/")} class="nav-brand" onclick={closeMenu}>
            <span class="nav-brand-badge">ENC</span>
            <span>Home</span>
        </a>

        <!-- Desktop navigační odkazy -->
        <nav aria-label="Hlavní navigace">
            <ul class="nav-links">
                {#each menu.links as link}
                    {@const external = isExternal(link.link)}
                    {@const href = resolveLink(link.link)}
                    {@const active = !external && isLinkActive(href)}
                    <li>
                        <a
                            {href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                            class={getLinkClass(link)}
                            class:active
                            aria-current={active ? "page" : undefined}
                            onclick={closeMenu}
                        >
                            <i class={link.icon} aria-hidden="true"></i>
                            <span>{link.title}</span>
                        </a>
                    </li>
                {/each}
            </ul>
        </nav>

        <!-- Rychlá akce + mobilní přepínač -->
        <div class="nav-actions">
            <button
                type="button"
                class="mobile-toggle"
                aria-label={isOpen ? "Zavřít menu" : "Otevřít menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                onclick={toggleMenu}
            >
                {#if isOpen}
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                {:else}
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <line x1="4" y1="7" x2="20" y2="7"></line>
                        <line x1="4" y1="12" x2="20" y2="12"></line>
                        <line x1="4" y1="17" x2="20" y2="17"></line>
                    </svg>
                {/if}
            </button>
        </div>
    </div>

    <!-- Mobilní rozbalovací menu -->
    {#if isOpen}
        <div class="mobile-menu open" id="mobile-menu">
            {#each menu.links as link}
                {@const external = isExternal(link.link)}
                {@const href = resolveLink(link.link)}
                {@const active = !external && isLinkActive(href)}
                <a
                    {href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    class={getLinkClass(link)}
                    class:active
                    aria-current={active ? "page" : undefined}
                    onclick={closeMenu}
                >
                    <i class={link.icon} aria-hidden="true"></i>
                    <span>{link.title}</span>
                </a>
            {/each}
        </div>
    {/if}
</header>
