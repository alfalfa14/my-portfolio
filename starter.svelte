<script>
	let library = $state([
		{ title: 'Book Wars', author: 'Thompson, John B.', pages: 511, pubYear: 2021 },
		{ title: 'Book Production', author: 'Bullock, Adrian', pages: 197, pubYear: 2012 }
	]);

	let formData = $state({
		title: '',
		author: '',
		pages: undefined,
		pubYear: undefined
	});

	// Create derived variables to count total pages and to sort the library.

	const inputConfig = [
		{ id: 'title', label: 'Title', type: 'text' },
		{ id: 'author', label: 'Author', type: 'text' },
		{ id: 'pages', label: 'Pages', type: 'number' },
		{ id: 'pubYear', label: 'Publication Year', type: 'number' }
	];

	function addBook() {
		if (!formData.title || !formData.author || !formData.pages || !formData.pubYear) return;

		library.push({ ...formData });

		formData.title = '';
		formData.author = '';
		formData.pages = undefined;
		formData.pubYear = undefined;
	}
</script>

<div id="inputs" class="flex max-w-sm flex-col gap-4">
	<!-- Create the input fields using #each -->

	<button
		onclick={addBook}
		class="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
	>
		Submit book
	</button>
</div>

<div class="prose prose-lg mt-4 pl-5">
	<!-- Add the page count here. -->

	<!-- Use an #each loop here to load the sorted library. -->
</div>
