<script lang="ts">
	import Card from '$lib/components/card.svelte';
	import Title from '$lib/components/title.svelte';
	import StatisticLine from '$lib/components/statistic-line.svelte';
	import { userInputs } from '$lib/states/user-input.svelte';

	const hotWaterConsumption = $derived(userInputs.hotWaterConsumption * userInputs.period);
	const totalPrice = $derived(hotWaterConsumption * userInputs.hotWaterPrice);
</script>

<Card>
	<Title text="Централізована гаряча вода" className="text-xl" />
	<StatisticLine label="Споживання:" value={`${hotWaterConsumption.toFixed(2)} м3`} />
	<StatisticLine
		label="Вартість:"
		value={`${totalPrice.toFixed(2)} грн`}
		className="border-b-0 font-bold text-lg"
	/>
</Card>
