<script lang="ts">
	// Import components here.
	// Define a state variables here for the searchterm.
	let searchTerm = $state('');
	let searchStatus = $state(false);
	let loading = $state(false);
	let errorMsg = $state('');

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

		const url =
			'https://en.wikipedia.org/w/api.php?action=query&list=search&prop=info&inprop=url&utf8=&format=json&origin=*&srlimit=5&srsearch=' +
			encodeURIComponent(searchTerm);

		try {
			loading = true;
			errorMsg = '';
			results = [];

			const response = await fetch(url);
			const data = await response.json();

			if (data && data.query && data.query.search) {
				results = data.query.search.map(function (item: any) {
					return {
						ns: item.ns,
						title: item.title,
						pageid: item.pageid,
						size: item.size,
						wordcount: item.wordcount,
						snippet: item.snippet,
						timestamp: item.timestamp
					};
				});
			} else {
				results = [];
			}

			searchStatus = true;
		} catch (error) {
			console.error('Search failed:', error);
			results = [];
			searchStatus = false;
			errorMsg = 'Search failed. Check console/network.';
		} finally {
			loading = false;
		}
	}
</script>

<main class="wrap">
	<div class="mb-10 text-center">
		<!-- Add a title and img at the top of the page. -->
		<!-- You can use the link below as the img src. -->
		<!-- https://upload.wikimedia.org/wikipedia/en/thumb/8/80/Wikipedia-logo-v2.svg/263px-Wikipedia-logo-v2.svg.png -->
		<h1 class="title">Wiki API Example</h1>
		<img
			class="logo"
			alt="Wikipedia"
			src="https://upload.wikimedia.org/wikipedia/commons/6/63/Wikipedia-logo.png"
		/>
	</div>

	<div class="mb-8 flex gap-2">
		<!-- Add a shadcn input and button below -->
		<!-- The input should have this attribute: onkeydown={(e) => e.key === 'Enter' && searchWikipedia()} -->
		<!-- The input value needs to be bound to a state variable. -->
		<!-- The button should launch the search using onclick={searchWikipedia}. -->
		<input
			class="searchInput"
			placeholder="Search Wikipedia..."
			bind:value={searchTerm}
			onkeydown={(e) => e.key === 'Enter' && searchWikipedia()}
		/>
		<button class="searchBtn" onclick={searchWikipedia} disabled={loading}>
			{loading ? 'Searching...' : 'Search'}
		</button>
	</div>

	{#if errorMsg}
		<p class="error">{errorMsg}</p>
	{/if}

	<!-- Output block -->
	<section class="space-y-6">
		<!-- Iterate over the results variable and display a nice summary for each. -->
		<!-- You might use <div> or <article> as a useful unit. -->
		<!-- Note: the Wikipedia API delivers raw html that you can format using Svelte's {@html} syntax. -->
		<!-- Each entry must have an anchor link that loads the wiki page in a new tab. -->
		<!-- The base URL to use in the anchor link is https://en.wikipedia.org/?curid=-->
		<!-- Add the pageid to the end of the base URL. -->
		{#each results as r (r.pageid)}
			<a
				class="card"
				href={"https://en.wikipedia.org/?curid=" + r.pageid}
				target="_blank"
				rel="noreferrer"
			>
				<h2 class="cardTitle">{r.title}</h2>
				<p class="cardSnippet">
					{@html r.snippet}...
				</p>
			</a>
		{/each}
	</section>
</main>

<style>
	.wrap {
		max-width: 720px;
		margin: 60px auto;
		padding: 0 20px;
		text-align: center;
		font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
	}
	.title {
		font-size: 44px;
		font-weight: 800;
		margin: 10px 0 24px;
	}
	.logo {
		width: 160px;
		height: 160px;
		object-fit: contain;
		margin: 0 auto 26px;
		display: block;
	}
	.searchInput {
		flex: 1;
		max-width: 480px;
		height: 54px;
		border-radius: 12px;
		border: 1px solid #d7dbe0;
		padding: 0 18px;
		font-size: 18px;
		outline: none;
	}
	.searchInput:focus {
		border-color: #2d6cdf;
		box-shadow: 0 0 0 3px rgba(45, 108, 223, 0.15);
	}
	.searchBtn {
		height: 54px;
		padding: 0 26px;
		border-radius: 12px;
		border: none;
		background: #2d6cdf;
		color: white;
		font-size: 18px;
		font-weight: 700;
		cursor: pointer;
	}
	.searchBtn:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
	.error {
		color: #b00020;
		margin: 10px 0;
	}
	.card {
		width: 100%;
		max-width: 640px;
		text-align: left;
		text-decoration: none;
		border: 1px solid #eceff3;
		border-radius: 16px;
		padding: 18px 20px;
		background: #fff;
		box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06);
		margin: 0 auto 16px;
	}
	.cardTitle {
		margin: 0 0 8px;
		font-size: 22px;
		color: #2d6cdf;
	}
	.cardSnippet {
		margin: 0;
		color: #222;
		line-height: 1.4;
	}
</style>
