<script lang="ts">
	import Input from '$lib/components/input.svelte';
	import Radio from '$lib/components/radio.svelte';
	import FieldLabel from '$lib/components/field-label.svelte';
	import { userInputs } from '$lib/states/user-input.svelte';

	const onSubmit = (e: Event) => {
		e.preventDefault();
		const formData = new FormData(e.target as HTMLFormElement);
		const raw = Object.fromEntries(formData);

		const data = {
			hotWaterConsumption: Number(raw.hotWaterConsumption),
			electricityPrice: Number(raw.electricityPrice),
			boilerPower: Number(raw.boilerPower), // Вт
			hotWaterPrice: Number(raw.hotWaterPrice),
			boilerVolume: Number(raw.boilerVolume), // л
			coldWaterPrice: Number(raw.coldWaterPrice),
			period: Number(raw.period), // міс
			inletTemp: Number(raw.inletTemp),
			targetTemp: Number(raw.targetTemp)
		};

		userInputs.hotWaterConsumption = data.hotWaterConsumption;
		userInputs.electricityPrice = data.electricityPrice;
		userInputs.boilerPower = data.boilerPower;
		userInputs.hotWaterPrice = data.hotWaterPrice;
		userInputs.boilerVolume = data.boilerVolume;
		userInputs.coldWaterPrice = data.coldWaterPrice;
		userInputs.period = data.period;
		userInputs.inletTemp = data.inletTemp;
		userInputs.targetTemp = data.targetTemp;
	};
</script>

<form onsubmit={onSubmit}>
	<div class="grid grid-cols-2 gap-4">
		<Input
			label="Споживання гарячої води (м3/місяць)"
			name="hotWaterConsumption"
			type="number"
			defaultValue={userInputs.hotWaterConsumption}
		/>
		<Input
			label="Потужність бойлера (Вт)"
			name="boilerPower"
			type="number"
			defaultValue={userInputs.boilerPower}
		/>
		<Input
			label="Ціна електроенергії (грн/кВт)"
			name="electricityPrice"
			type="number"
			defaultValue={userInputs.electricityPrice}
		/>
		<Input
			label="Об'єм бойлера (л)"
			name="boilerVolume"
			type="number"
			defaultValue={userInputs.boilerVolume}
		/>
		<Input
			label="Ціна гарячої води (грн/м3)"
			name="hotWaterPrice"
			type="number"
			defaultValue={userInputs.hotWaterPrice}
		/>
		<Input
			label="Вхідна температура води (°C)"
			name="inletTemp"
			type="number"
			defaultValue={userInputs.inletTemp}
		/>
		<Input
			label="Ціна холодної води (грн/м3)"
			name="coldWaterPrice"
			type="number"
			defaultValue={userInputs.coldWaterPrice}
		/>
		<Input
			label="Цільова температура води (°C)"
			name="targetTemp"
			type="number"
			defaultValue={userInputs.targetTemp}
		/>
	</div>
	<div class="my-3">
		<FieldLabel for="period">Період</FieldLabel>
		<div class="flex gap-2">
			<Radio label="Місяць" value="1" name="period" defaultChecked />
			<Radio label="3 місяці" value="3" name="period" />
			<Radio label="6 місяців" value="6" name="period" />
			<Radio label="9 місяців" value="9" name="period" />
			<Radio label="Рік" value="12" name="period" />
		</div>
	</div>
	<div>
		<button class="w-full rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-600">
			Обчислити
		</button>
	</div>
</form>
