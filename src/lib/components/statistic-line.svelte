<script lang="ts">
	import classNames from 'classnames';
	import { twMerge } from 'tailwind-merge';

	interface Props {
		label: string;
		value: string | number;
		className?: string;
	}

	let { label, value, className }: Props = $props();
</script>

<div
	class={twMerge(
		classNames('flex items-center justify-between border-b border-gray-200 py-2 text-sm', className)
	)}
>
	<span>{label}</span>
	<span>{value}</span>
</div>
