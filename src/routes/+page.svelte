<script>
	import { Define, Store } from '#lib';
	import { Button } from '#lib/components/ui/button/index.js';

	const name = Define('SvelteKit');
	const state = Store({ count: 0 });
</script>

<p>Name: {name.get()}</p>
<!-- Svelte 5 支持直接绑定 get/set 函数 -->
<input bind:value={name.get, name.set} />

<Button onclick={() => state.get().count++}>
	Count: {state.get().count}
</Button>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
<Button>Click me</Button>
