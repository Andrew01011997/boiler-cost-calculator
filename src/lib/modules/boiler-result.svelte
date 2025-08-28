<script lang="ts">
	import Card from '$lib/components/card.svelte';
	import StatisticLine from '$lib/components/statistic-line.svelte';
	import Title from '$lib/components/title.svelte';
	import { userInputs } from '$lib/states/user-input.svelte';

	const c = 0.00117;

	const boilerVolume = $derived(userInputs.boilerVolume);
	const boilerPower = $derived(userInputs.boilerPower / 1000);
	const deltaTemp = $derived(userInputs.targetTemp - userInputs.inletTemp);
	const fullBoilHours = $derived((c * boilerVolume * deltaTemp) / boilerPower);

	const averageWaterConsumptionPerDay = $derived((userInputs.hotWaterConsumption * 1000) / 30);
	const workingHoursPerDay = $derived(
		(averageWaterConsumptionPerDay / boilerVolume) * fullBoilHours
	);
	const electricityPricePerDay = $derived(
		workingHoursPerDay * boilerPower * userInputs.electricityPrice
	);
	const totalElectricityPrice = $derived(electricityPricePerDay * userInputs.period * 30);
	const totalColdWaterPrice = $derived(
		userInputs.hotWaterConsumption * userInputs.coldWaterPrice * userInputs.period
	);
</script>

<Card>
	<Title text={`Бойлер ${userInputs.boilerPower} Вт`} className="text-xl" />
	<StatisticLine label="Час нагріву бойлера:" value={`${fullBoilHours.toFixed(2)} год`} />
	<StatisticLine
		label="Середнє вкористання води в день:"
		value={`${averageWaterConsumptionPerDay.toFixed(2)} л`}
	/>
	<StatisticLine label="Час роботи за день:" value={`${workingHoursPerDay.toFixed(2)} год`} />
	<StatisticLine
		label="Вартість електроенергії за день:"
		value={`${electricityPricePerDay.toFixed(2)} грн`}
	/>
	<StatisticLine
		label="Вартість електроенергії за обраний період:"
		value={`${totalElectricityPrice.toFixed(2)} грн`}
	/>
	<StatisticLine
		label="Вартість холодної води за обраний період:"
		value={`${totalColdWaterPrice.toFixed(2)} грн`}
	/>
	<StatisticLine
		label="Вартість:"
		value={`${(totalColdWaterPrice + totalElectricityPrice).toFixed(2)} грн`}
		className="border-b-0 font-bold text-lg"
	/>
</Card>
