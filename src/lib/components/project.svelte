<script lang="ts">
    import projects from "$lib/data/projects.yml";
</script>

{#each projects.projects as project, i}
    {#if project.status === "active"}
        <article class="project-row">
            <div>
                <div class="project-header">
                    <h3 class="project-title">{project.name}</h3>
                </div>
                <p class="project-desc">{project.description}</p>
            </div>

            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
                aria-label={project.name}
            >
                {#if project.url.includes("github.com")}
                    <i class="fa-brands fa-github"></i> <span>GitHub</span>
                {:else if project.url.includes("youtube.com")}
                    <i class="fa-brands fa-youtube"></i> <span>Watch</span>
                {:else}
                    <i class="fa-solid fa-globe"></i> <span>Website</span>
                {/if}
            </a>

            {#if project.wiki}
                <a
                    href={project.wiki}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-link"
                >
                    <i class="fa-solid fa-book"></i> Documentation
                </a>
            {/if}
        </article>
    {/if}
{/each}
