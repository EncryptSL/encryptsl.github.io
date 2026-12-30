<script lang="ts">
    import { onMount } from "svelte";

    let {
        guildId,
        username,
        fallbackText = "Exploring Milky Way",
        pollIntervalMs = 30000,
    } = $props();

    let status = $state<DiscordStatus>("offline");
    let hasLoaded = $state(false);
    let hasError = $state(false);
    let widgetDisabled = $state(false);

    type DiscordStatus = "online" | "idle" | "dnd" | "offline";

    const labels: Record<DiscordStatus, string> = {
        online: "Online",
        idle: "Away",
        dnd: "Don't Disturb",
        offline: "Offline",
    };

    function normalizeStatus(value: unknown): DiscordStatus {
        if (value === "online" || value === "idle" || value === "dnd") {
            return value;
        }
        return "offline";
    }

    let label = $derived.by(() => {
        if (!hasLoaded || hasError) return fallbackText;
        return labels[status];
    });

    async function fetchStatus(signal) {
        if (!guildId || !username || widgetDisabled) return;

        try {
            const res = await fetch(
                `https://discord.com/api/guilds/${guildId}/widget.json`,
                { signal },
            );

            if (res.status === 404 || res.status === 403) {
                widgetDisabled = true;
                hasError = true;
                return;
            }

            if (!res.ok) {
                hasError = true;
                return;
            }

            const data = await res.json();
            const target = username.toLowerCase();
            const member = (data.members ?? []).find(
                (m) => m.username?.toLowerCase() === target,
            );

            status = normalizeStatus(member?.status);
            hasError = false;
            hasLoaded = true;
        } catch (err) {
            if (err?.name === "AbortError") return;
            hasError = true;
        }
    }

    onMount(() => {
        const controller = new AbortController();
        fetchStatus(controller.signal);

        const timer = setInterval(() => {
            if (!widgetDisabled) {
                fetchStatus(controller.signal);
            }
        }, pollIntervalMs);

        return () => {
            controller.abort();
            clearInterval(timer);
        };
    });
</script>

<div class="status-badge" data-status={status}>
    <span class="status-dot"></span>
    <span>{label}</span>
</div>
