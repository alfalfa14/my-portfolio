<script>
	import Anchor from '$lib/components/ui/anchor.svelte';
	import OrderedList from '$lib/components/ui/ordered-list.svelte';

	// Data to pass into the Anchor component
	const schoolLink = {
		href: 'https://www.uchicago.edu/',
		text: 'UChicago',
		style: 'color: maroon;'
	};

	// State variable for an input field.
	let name = $state('');

	// Data to pass into the OrderedList component
	let items = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'
	];

	//Increment example using $state
	let count = $state(0);
	function increment() {
		count += 1;
	}

	// Sum example using $state and $derived. See MDN for documentation on .reduce()
	let numbers = $state([1, 2, 3, 4]);
	const total = $derived(
		numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
	);
	function addNumber() {
		numbers.push(numbers.length + 1);
	}

	// Conditional example using $state, setting the boolean variable to begin as false, making the checkbox unchecked.
	let agreed = $state(false);

	// Data for the grocery list
	let groceryList = [
		{ name: 'Apples', quantity: 5, unitPrice: 0.5 },
		{ name: 'Bananas', quantity: 3, unitPrice: 0.25 },
		{ name: 'Oranges', quantity: 10, unitPrice: 0.75 }
	];
</script>

<!-- END OF THE SCRIPT AND BEGINNING OF THE SVELTE/HTML MARKUP -->

<div class="my-6 prose-2xl font-bold">Demonstrating Runes and Components in Svelte</div>

<!-- State and Conditional HTML using #if -->
<div>
	<p class="prose-lg border-b-2 font-bold">Incrementing using state</p>
	<button
		class="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-slate-50 hover:bg-slate-400"
		onclick={increment}
	>
		Click to increment
	</button>

	<p class="mt-4">
		Thank you for clicking {count}
		{count === 1 ? 'time' : 'times'}.
	</p>
</div>

<!-- State bound to a checkbox -->
<div>
	<p class="prose-lg border-b-2 font-bold">Conditional state based on user input</p>
	<label>
		<input type="checkbox" bind:checked={agreed} />
		Yes! Send me regular email spam
	</label>

	{#if agreed}
		<p>Thank you. We will bombard your inbox and sell your personal details.</p>
	{:else}
		<p>You must opt in to continue. If <i>you</i> are not paying, <i>you</i> are the product.</p>
	{/if}
	<button
		class="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
		disabled={!agreed}
	>
		Subscribe
	</button>

	<!-- Using Derived Rune -->
	<div>
		<p class="prose-lg border-b-2 font-bold">Summing using derived rune</p>

		<button
			onclick={addNumber}
			class="rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-slate-50 hover:bg-blue-400"
		>
			Click to sum
		</button>
		{#if numbers}
			<p>{total} = {numbers.join(' + ')}</p>
		{/if}
	</div>

	<!-- OrderedList Component -->
	<div>
		<p class="prose-lg border-b-2 font-bold">Ordered list component using $props</p>
		<OrderedList {items} />
	</div>

	<!-- Anchor Component -->
	<p class="prose-lg border-b-2 font-bold">Anchor Component using Spread Syntax</p>
	<Anchor {...schoolLink} />

	<!-- State and Bind -->
	<div>
		<p class="prose-lg border-b-2 font-bold">Reactive input using $state and bind</p>
		<label for="nameInput">What is your name?</label>
		<input class="border-2 border-b-cyan-900" type="text" id="nameInput" bind:value={name} />

		{#if name}
			<div>Hello, {name}! Welcome!</div>
		{:else}
			<div class="font-medium text-amber-600">Please enter your name above.</div>
		{/if}
	</div>

	<div class="prose-lg mt-6 border-b-2 font-bold">My Grocery List using &#123; #each &#125;</div>
	<div>
		{#each groceryList as { name, quantity, unitPrice }}
			{@debug name, quantity, unitPrice}
			<p>
				${(quantity * unitPrice).toFixed(2)} -- {quantity}
				{name} (@ ${unitPrice.toFixed(2)} ea.).
			</p>
		{:else}
			<p class="text-red-500">No items in the grocery list.</p>
		{/each}
	</div>
</div>
