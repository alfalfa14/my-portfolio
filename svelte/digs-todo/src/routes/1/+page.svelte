<script lang="ts">
	type Todo = {
		text: string;
		done: boolean;
	};
	let todos = $state<Todo[]>([]);
	let newTodo = $state('');

	function addTodo() {
		if (newTodo.trim() === '') return;

		todos = [...todos, { text: newTodo, done: false }];
		newTodo = '';
	}

	function deleteTodo(index: number) {
		todos = todos.filter((_, i) => i !== index);
	}

	function toggleTodo(index: number) {
		todos[index].done = !todos[index].done;

		todos = [...todos];
	}
</script>

<h1 class="text-3xl font-bold mb-4">Step 1: Basic ToDo</h1>

<input
	class="border p-2 mr-2"
	bind:value={newTodo}
	on:keydown={(e) => {
		if (e.key === 'Enter') addTodo();
	}}
	placeholder="Add a task..."
/>

<button
	class="bg-blue-500 text-white px-4 py-2"
	on:click={addTodo}
>
	Add
</button>

<ul class="mt-4">
	{#each todos as todo, index}
		<li class="flex items-center justify-between border-b py-2">

			<div class="flex items-center gap-2">
				<input
					type="checkbox"
					checked={todo.done}
					on:change={() => toggleTodo(index)}
				/>

				<span class={todo.done ? "line-through text-gray-400" : ""}>
					{todo.text}
				</span>
			</div>

			<button
				class="text-red-500"
				on:click={() => deleteTodo(index)}
			>
				Delete
			</button>

		</li>
	{/each}
</ul>