<h1>TEST</h1>
<script lang="ts">
	// Import components here.
	// Define a state variables here for the searchterm.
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
		if (!searchTerm) return;
		// construct the URL for the Wikipedia API including the search term
		const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&prop=info&inprop=url&utf8=&format=json&origin=*&srlimit=10&srsearch=${encodeURIComponent(searchTerm)}`;
		try {
			// This is the fetch and response code
			const response = await fetch(url);
			const data = await response.json();
			// Define what to take from the response and add to the results variable.

			searchStatus = true; // What is this variable doing?
		} catch (error) {
			console.error('Search failed:', error);
			results = [];
			searchStatus = false;
		}
	}
</script>

<main class="mx-auto max-w-2xl p-6">
	<div class="mb-10 text-center">
		<!-- Add a title and img at the top of the page. -->
		<!-- You can use the link below as the img src. -->
		<!-- https://upload.wikimedia.org/wikipedia/en/thumb/8/80/Wikipedia-logo-v2.svg/263px-Wikipedia-logo-v2.svg.png -->
	</div>

	<div class="mb-8 flex gap-2">
		<!-- Add a shadcn input and button below -->
		<!-- The input should have this attribute: onkeydown={(e) => e.key === 'Enter' && searchWikipedia()} -->
		<!-- The input value needs to be bound to a state variable. -->
		<!-- The button should launch the search using onclick={searchWikipedia}. -->
	</div>

	<!-- Output block -->
	<section class="space-y-6">
		<!-- Iterate over the results variable and display a nice summary for each. -->
		<!-- You might use <div> or <article> as a useful unit. -->
		<!-- Note: the Wikipedia API delivers raw html that you can format using Svelte's {@html} syntax. -->
		<!-- Each entry must have an anchor link that loads the wiki page in a new tab. -->
		<!-- The base URL to use in the anchor link is https://en.wikipedia.org/?curid=-->
		<!-- Add the pageid to the end of the base URL. -->
	</section>
</main>
