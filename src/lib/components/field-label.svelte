<script lang="ts">
	import type { Snippet } from 'svelte';
	import classNames from 'classnames';

	interface Props {
		children: Snippet;
		for: string;
		className?: string;
	}

	let { children, for: htmlFor, className }: Props = $props();
</script>

<label for={htmlFor} class={classNames('text-xs', className)}>{@render children()}</label>
