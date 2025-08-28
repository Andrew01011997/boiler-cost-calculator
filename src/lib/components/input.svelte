<script lang="ts">
	import classNames from 'classnames';
	import FieldLabel from './field-label.svelte';

	interface Props {
		value?: string;
		onChange?: (value: string) => void;
		label: string;
		className?: string;
		name?: string;
		type?: string;
		defaultValue?: string | number;
	}

	let {
		value: propsValue = '',
		onChange,
		label,
		className,
		name,
		type,
		defaultValue
	}: Props = $props();

	let value = $state(propsValue);

	$effect(() => {
		if (propsValue && propsValue !== value) {
			value = propsValue;
		}
	});

	let id = $derived(label.replace(' ', '-'));

	let isFocused = $state(false);

	const onChangeValue = (eventValue: string) => {
		value = eventValue;
		onChange?.(eventValue);
	};
</script>

<div class={classNames('relative flex', className)}>
	<FieldLabel
		for={id}
		className={classNames('absolute -top-1/4 left-2 bg-white px-1', isFocused && ' text-blue-500')}
	>
		{label}
	</FieldLabel>
	<input
		{id}
		{name}
		{value}
		{type}
		{defaultValue}
		step={type === 'number' ? '0.01' : undefined}
		class="w-full rounded border border-gray-300 px-2 py-1.5"
		onfocus={() => (isFocused = true)}
		onblur={() => (isFocused = false)}
		onchange={(e: Event) => onChangeValue((e.target as HTMLInputElement).value)}
	/>
</div>
