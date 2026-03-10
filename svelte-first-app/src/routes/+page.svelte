<script lang="ts">
	// shadcn components (default install location)
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';

	// State variables (Svelte 5 runes)
	let searchTerm = $state('');
	let searchStatus = $state(false);

	// Here is a type that defines what Wikipedia might return.
	type WikiSearchResult = {
		ns: number;
		title: string;
		pageid: number;
		size: number;
		wordcount: number;
		snippet: string;
		timestamp: string;
	};

	let results = $state<WikiSearchResult[]>([]);

	async function searchWikipedia() {
		if (!searchTerm.trim()) return;

		// reset state for a new search
		searchStatus = false;
		results = [];

		const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&prop=info&inprop=url&utf8=&format=json&origin=*&srlimit=10&srsearch=${encodeURIComponent(
			searchTerm
		)}`;

		try {
			const response = await fetch(url);
			const data = await response.json();

			// take the search array from the response
			// data.query.search is an array of results
			results = (data?.query?.search ?? []) as WikiSearchResult[];

			// searchStatus = “we have performed a search”
			// used to decide whether to show “no results” messages
			searchStatus = true;
		} catch (error) {
			console.error('Search failed:', error);
			results = [];
			searchStatus = false;
		}
	}
</script>

<main class="mx-auto max-w-3xl p-6">
	<!-- Title + globe -->
	<div class="mb-10 text-center">
		<h1 class="text-4xl font-semibold tracking-tight">Wiki API Example</h1>

		<!-- 这张就是老师截图里的“球” -->
		<img
			class="mx-auto mt-6 w-28 opacity-90"
			alt="Wikipedia globe"
			src="https://upload.wikimedia.org/wikipedia/en/thumb/8/80/Wikipedia-logo-v2.svg/263px-Wikipedia-logo-v2.svg.png"
		/>
	</div>

	<!-- Search area -->
	<div class="mx-auto mb-10 max-w-xl">
		<div class="flex gap-3">
			<Input
				class="h-11"
				placeholder="Search Wikipedia..."
				bind:value={searchTerm}
				onkeydown={(e) => e.key === 'Enter' && searchWikipedia()}
			/>
			<Button onclick={searchWikipedia} class="h-11 px-8">Search</Button>
		</div>
	</div>

	<!-- Output -->
	<section class="space-y-6">
		{#if searchStatus && results.length === 0}
			<p class="text-center text-sm text-muted-foreground">No results. Try a different keyword.</p>
		{/if}

		{#each results as r (r.pageid)}
			<article class="rounded-xl border bg-card p-6 shadow-sm">
				<a
					class="text-xl font-semibold text-blue-600 hover:underline"
					href={`https://en.wikipedia.org/?curid=${r.pageid}`}
					target="_blank"
					rel="noreferrer"
				>
					{r.title}
				</a>

				<p class="mt-3 text-sm leading-6 text-muted-foreground">
					{@html r.snippet}...
				</p>
			</article>
		{/each}
	</section>
</main>