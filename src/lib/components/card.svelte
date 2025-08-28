<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		className?: string;
		children: Snippet;
	}

	let { children, className }: Props = $props();
</script>

<div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-md {className}">
	{@render children()}
</div>
