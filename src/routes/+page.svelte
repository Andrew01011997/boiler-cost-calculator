<script lang="ts">
	import Card from '$lib/components/card.svelte';
	import Title from '$lib/components/title.svelte';
	import UserInput from '$lib/modules/user-input.svelte';
	import RegularHotWaterResult from '$lib/modules/regular-hot-water-result.svelte';
	import BoilerResult from '$lib/modules/boiler-result.svelte';
	import { userInputs, type UserInputs } from '$lib/states/user-input.svelte';

	let isDataEntered = $derived(userInputs && Object.keys(userInputs).length > 0);
</script>

<Card>
	<Title text="Bioler Cost Calculator" className="mb-8 text-center" />
	<UserInput />
</Card>
{#if isDataEntered}
	<div class="grid grid-cols-2 gap-4">
		<RegularHotWaterResult />
		<BoilerResult />
	</div>
{/if}
