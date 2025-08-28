export interface UserInputs {
	hotWaterConsumption: number;
	electricityPrice: number;
	boilerPower: number;
	hotWaterPrice: number;
	boilerVolume: number;
	coldWaterPrice: number;
	period: number;
	inletTemp: number;
	targetTemp: number;
}

export const userInputs = $state<UserInputs>({
	hotWaterConsumption: 3.5,
	electricityPrice: 4.32,
	boilerPower: 700,
	hotWaterPrice: 120,
	boilerVolume: 50,
	coldWaterPrice: 19,
	period: 1,
	inletTemp: 10,
	targetTemp: 55
});
