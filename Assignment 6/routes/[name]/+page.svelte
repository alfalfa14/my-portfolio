<script lang="ts">
    import type { PoetDetail, Poem } from '$lib/index';
    import { Input } from '$lib/components/ui/input/index.js';
    import { Button } from '$lib/components/ui/button/index.js';
    
    let { data } = $props();
    const poet: PoetDetail = data.poet;
    
    let searchQuery: string = $state('');
    
    // Asked AI: "How do I filter poems in real-time based on search input using Svelte 5?"
    // AI suggested using $derived with filter() and showed me the syntax
    let filteredPoems: Poem[] = $derived(
        searchQuery === ''
            ? poet.poems
            : poet.poems.filter((poem: Poem) => {
                const query = searchQuery.toLowerCase();
                const titleMatch = poem.title.toLowerCase().includes(query);
                
                // Asked AI: "How to check if any line of a poem contains the search term?"
                // AI said to use .some() on the lines array
                const linesMatch = poem.lines.some((line: string) => 
                    line.toLowerCase().includes(query)
                );
                return titleMatch || linesMatch;
            })
    );
    
    function goHome() {
        window.location.href = '/';
    }
</script>

<main class="mx-auto max-w-4xl p-8">
    <div class="mb-6">
        <Button onclick={goHome} variant="outline" class="mb-4">
            ← Return to main list
        </Button>
    </div>
    
    <div class="mb-8">
        <h1 class="mb-2 text-4xl font-bold text-slate-800">Poems of {poet.name}</h1>
        <p class="text-lg text-slate-600">{filteredPoems.length} poems</p>
    </div>
    
    <!-- Asked AI: "How to connect shadcn Input to a state variable in Svelte 5?" -->
    <!-- AI showed me to use bind:value={searchQuery} for two-way binding -->
    <div class="mb-8 max-w-md">
        <Input 
            type="text" 
            placeholder="Filter poems by title or content" 
            bind:value={searchQuery}
            class="w-full"
        />
    </div>
    
    <div class="space-y-8">
        {#if filteredPoems.length === 0}
            <div class="rounded-lg bg-slate-50 p-8 text-center">
                <p class="text-slate-500">No matching results.</p>
            </div>
        {:else}
            <!-- Asked AI: "How to loop through poems and display them with Tailwind styling?" -->
            <!-- AI suggested using #each and gave me the prose classes for typography -->
            {#each filteredPoems as poem, index}
                <article class="prose prose-slate max-w-none rounded-lg bg-white p-6 shadow">
                    <h2 class="mb-4 text-2xl font-semibold text-slate-800">
                        {index + 1}. {poem.title}
                    </h2>
                    <div class="space-y-2 text-slate-700">
                        {#each poem.lines as line}
                            <p>{line}</p>
                        {/each}
                    </div>
                    <p class="mt-4 text-sm text-slate-500">
                        Line count: {poem.lineCount} | Word count: {poem.wordCount}
                    </p>
                </article>
            {/each}
        {/if}
    </div>
</main>