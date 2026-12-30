<script lang="ts">
    import { onMount } from "svelte";
    import { slide } from "svelte/transition";

    type TerminalLineType = "cmd" | "out";

    interface TerminalLine {
        type: TerminalLineType;
        html: string;
        className: string;
    }

    interface RenderedLine extends TerminalLine {
        text?: string;
    }

    type TimerHandle = ReturnType<typeof setTimeout>;

    export let title: string = "console://encryptsl";
    export let typingSpeed: number = 34;
    export let lineDelay: number = 380;
    export let moreLabel: string = "Read more";
    export let lessLabel: string = "Show less";

    let mainSlotHost: HTMLDivElement | undefined;
    let moreSlotHost: HTMLDivElement | undefined;
    let hasMoreContent: boolean = false;
    let isExpanded: boolean = false;

    let mainLines: TerminalLine[] = [];
    let moreLines: TerminalLine[] = [];
    let renderedMain: RenderedLine[] = [];
    let renderedMore: RenderedLine[] = [];

    let mainTimer: TimerHandle | undefined;
    let moreTimer: TimerHandle | undefined;
    let isMainRunning: boolean = false;
    let isMoreRunning: boolean = false;

    let activeCmdIndex: number = -1;
    let activeMoreCmdIndex: number = -1;

    function extractLines(host: HTMLElement | undefined): TerminalLine[] {
        if (!host) return [];

        const nodes = Array.from(host.querySelectorAll<HTMLElement>("[data-cmd], [data-out]"));
        const extracted: TerminalLine[] = [];

        for (const el of nodes) {
            const html = el.innerHTML.trim();
            if (!html) continue;

            extracted.push({
                type: el.hasAttribute("data-cmd") ? "cmd" : "out",
                html,
                className: el.className || ""
            });
        }

        return extracted;
    }

    function runSequence(
        source: TerminalLine[],
        onUpdate: (list: RenderedLine[], cmdIdx: number) => void,
        onDone: () => void,
        setTimer: (timer: TimerHandle) => void,
        speed: number,
        delay: number
    ): void {
        let lineIdx = 0;
        let charIdx = 0;
        let current: RenderedLine[] = [];

        function step(): void {
            if (lineIdx >= source.length) {
                onDone();
                return;
            }

            const item = source[lineIdx];

            if (item.type === "out") {
                current = [...current, item];
                onUpdate(current, -1);
                lineIdx += 1;
                charIdx = 0;
                setTimer(setTimeout(step, delay));
                return;
            }

            if (charIdx === 0) {
                current = [...current, { ...item, text: "" }];
            }

            const fullText = item.html;
            if (charIdx < fullText.length) {
                const lastIndex = current.length - 1;
                current[lastIndex] = {
                    ...item,
                    text: fullText.slice(0, charIdx + 1)
                };
                current = [...current];
                onUpdate(current, lastIndex);
                charIdx += 1;
                setTimer(setTimeout(step, speed));
            } else {
                lineIdx += 1;
                charIdx = 0;
                setTimer(setTimeout(step, delay));
            }
        }

        step();
    }

    function prefersReducedMotion(): boolean {
        return typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function startMain(reduced: boolean): void {
        if (mainTimer !== undefined) clearTimeout(mainTimer);

        if (reduced) {
            renderedMain = [...mainLines];
            isMainRunning = false;
            activeCmdIndex = -1;
            return;
        }

        renderedMain = [];
        isMainRunning = true;

        runSequence(
            mainLines,
            (list, cmdIdx) => {
                renderedMain = list;
                activeCmdIndex = cmdIdx;
            },
            () => {
                isMainRunning = false;
                activeCmdIndex = -1;
            },
            (t) => {
                mainTimer = t;
            },
            typingSpeed,
            lineDelay
        );
    }

    function toggleMore(): void {
        isExpanded = !isExpanded;
        if (moreTimer !== undefined) clearTimeout(moreTimer);

        if (!isExpanded) {
            renderedMore = [];
            isMoreRunning = false;
            activeMoreCmdIndex = -1;
            return;
        }

        if (prefersReducedMotion()) {
            renderedMore = [...moreLines];
            isMoreRunning = false;
            activeMoreCmdIndex = -1;
            return;
        }

        renderedMore = [];
        isMoreRunning = true;

        runSequence(
            moreLines,
            (list, cmdIdx) => {
                renderedMore = list;
                activeMoreCmdIndex = cmdIdx;
            },
            () => {
                isMoreRunning = false;
                activeMoreCmdIndex = -1;
            },
            (t) => {
                moreTimer = t;
            },
            typingSpeed,
            lineDelay
        );
    }

    onMount(() => {
        mainLines = extractLines(mainSlotHost);
        moreLines = extractLines(moreSlotHost);
        hasMoreContent = moreLines.length > 0;

        startMain(prefersReducedMotion());

        return () => {
            if (mainTimer !== undefined) clearTimeout(mainTimer);
            if (moreTimer !== undefined) clearTimeout(moreTimer);
        };
    });
</script>

<div class="term" role="region" aria-label={title}>
    <div class="term-bar">
        <span>{title}</span>
        {#if hasMoreContent}
            <button
                type="button"
                class="term-toggle"
                aria-expanded={isExpanded}
                on:click={toggleMore}
            >
                {isExpanded ? lessLabel : moreLabel}
            </button>
        {/if}
    </div>

    <div class="term-slot-source" bind:this={mainSlotHost} aria-hidden="true">
        <slot />
    </div>
    <div class="term-slot-source" bind:this={moreSlotHost} aria-hidden="true">
        <slot name="more" />
    </div>

    <div class="term-body">
        {#each renderedMain as line, i}
            <div class="term-line {line.type} {line.className}">
                {#if line.type === "cmd"}
                    <span class="prompt">$</span>
                    <span>{line.text}</span>
                    {#if isMainRunning && i === activeCmdIndex}
                        <span class="cursor" aria-hidden="true"></span>
                    {/if}
                {:else}
                    <div class="out-html">{@html line.html}</div>
                {/if}
            </div>
        {/each}

        {#if isExpanded}
            <div class="term-more" transition:slide={{ duration: 220 }}>
                {#each renderedMore as line, i}
                    <div class="term-line {line.type} {line.className}">
                        {#if line.type === "cmd"}
                            <span class="prompt">$</span>
                            <span>{line.text}</span>
                            {#if isMoreRunning && i === activeMoreCmdIndex}
                                <span class="cursor" aria-hidden="true"></span>
                            {/if}
                        {:else}
                            <div class="out-html">{@html line.html}</div>
                        {/if}
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</div>

<style>
    .term {
        border: 1px solid var(--accent, #1f518f);
        border-radius: 0;
        background: #0f1115;
        color: #e4e7ec;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.92rem;
    }

    .term-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.45rem 0.85rem;
        border-bottom: 1px solid color-mix(in srgb, var(--accent, #1f518f) 40%, transparent);
        color: #98a2b3;
        font-size: 0.8rem;
    }

    .term-toggle {
        background: transparent;
        color: var(--color-white, #1f518f);
        border: 1px solid var(--accent, #1f518f);
        border-radius: 0;
        padding: 0.2rem 0.6rem;
        font: inherit;
        font-size: 0.78rem;
        cursor: pointer;
    }

    .term-toggle:hover {
        background: var(--accent, #1f518f);
        color: #fff;
    }

    .term-slot-source {
        display: none;
    }

    .term-body {
        padding: 0.9rem 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
    }

    .term-more {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        margin-top: 0.35rem;
        padding-top: 0.65rem;
        border-top: 1px dashed color-mix(in srgb, var(--accent, #1f518f) 35%, transparent);
    }

    .term-line {
        display: flex;
        align-items: baseline;
        gap: 0.5rem;
        line-height: 1.6;
        word-break: break-word;
    }

    .prompt {
        color: var(--accent, #1f518f);
        user-select: none;
    }

    .out-html {
        color: #cbd5e1;
        padding-left: 1rem;
        flex: 1;
    }

    .cursor {
        display: inline-block;
        width: 0.55ch;
        height: 1em;
        background: var(--accent, #1f518f);
        animation: blink 1s steps(1) infinite;
    }

    @keyframes blink {
        50% { opacity: 0; }
    }
</style>
