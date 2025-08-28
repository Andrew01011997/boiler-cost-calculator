<script lang="ts">
	interface Props {
		label: string;
		value: string;
		name: string;
		className?: string;
		defaultChecked?: boolean;
	}

	let { label, value, name, className, defaultChecked }: Props = $props();
</script>

<label class="group">
	<input class="hidden" type="radio" {name} {value} {defaultChecked} />
	<span
		class="block w-fit cursor-pointer rounded-full border border-gray-300 px-2 py-1 transition-all group-has-checked:bg-blue-500 group-has-checked:text-white"
	>
		{label}
	</span>
</label>
