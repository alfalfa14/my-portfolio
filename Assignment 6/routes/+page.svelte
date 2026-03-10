<script lang="ts">
    import type { Poet } from '$lib/index';
    
    let { data } = $props();
    const poets: Poet[] = data.poets;
    
    console.log('Data:', data);
    console.log('Poets:', poets);
</script>

<main class="mx-auto max-w-4xl p-8">
    <div class="mb-12 text-center">
        <h1 class="mb-4 text-5xl font-bold text-slate-800">Poetry Database</h1>
        <p class="text-xl text-slate-600">
            Welcome to the poetry database. Browse poets and read their works.
        </p>
    </div>
    
    <div class="grid gap-4 md:grid-cols-2">
        {#each poets as poet}
            <a 
                href="/{poet.name}"
                class="rounded-lg bg-white p-6 shadow-lg transition-all hover:shadow-xl"
            >
                <h2 class="text-2xl font-semibold text-slate-800">{poet.name}</h2>
                <p class="mt-2 text-slate-600">{poet.poemCount} poems</p>
            </a>
        {/each}
    </div>
</main>