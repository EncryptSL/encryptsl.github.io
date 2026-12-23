<script lang="ts">
    import { age, year } from "$lib/age";
    import DiscordStatusBadge from "$lib/components/DiscordStatusBadge.svelte";
    import Seo from "$lib/components/Seo.svelte";
    import Project from "$lib/components/project.svelte";
    import Techstack from "$lib/components/techstack.svelte";
</script>

<Seo
    title="EncryptSL - Developer"
    description="I'm a Software Developer focused on robust back-end systems using Kotlin and PHP."
    image="https://avatars.githubusercontent.com/u/9441083?v=4&size=500"
    url="https://encryptsl.github.io/"
/>

<section id="o-mne" class="card-section hero-section">
    <div class="hero-top">
        <div class="profile-info">
            <div class="avatar">
                <img src="https://avatars.githubusercontent.com/u/9441083?v=4" height="64" width="64" alt="avatar" />
            </div>
            <div>
                <h1 class="profile-name">
                    Hi, I'm EncryptSL 👋 <strong>{$age}</strong> years old
                </h1>
                <p class="profile-role">Software Developer</p>
            </div>
        </div>
        <DiscordStatusBadge
          guildId="1382804665556533328"
          username="->encrypt/CZ/<-"
          fallbackText="Exploring milky way"
        />
    </div>
    <div class="hero-bio">
        <p class="leading-relaxed text-base md:text-lg mt-4">
            My hobbies are
            <strong class="text-purple-400 font-bold">
                mountain climbing
            </strong>,
            <strong class="text-purple-400 font-bold">gym fitness</strong>,
            <strong class="text-purple-400 font-bold">via ferratas</strong>, and
            <strong class="text-purple-400 font-bold">alpinism</strong>.
        </p>
    </div>
</section>

<section id="stack" class="card-section">
    <h2 class="section-label"><span>//</span> Tech Stack</h2>
    <div class="skills-wrap">
        <Techstack />
    </div>
</section>

<section id="projekty" class="card-section">
    <h2 class="section-label"><span>//</span> Highlighted Projects</h2>
    <div class="projects-list">
        <Project />
    </div>
</section>
