<script lang="ts">
    import tech_stack from "$lib/data/tech_stack.yml";
</script>

{#each tech_stack.skills as skill}
    <span class="skill-pill {skill.highlight}">{skill.title}</span>
{/each}
