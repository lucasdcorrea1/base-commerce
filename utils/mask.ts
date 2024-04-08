export const toFloat = (number: any, decimal = 2) => Number(number).toFixed(decimal);

export const toMoney = (number: any) => {
	const isNegative = +number < 0;
	const value = toFloat(
		String(number)
			.replace(',', '.')
			.replace(/[^\d.]/g, '')
	).replace('.', '');
	let newCurrency = '';
	for (let i = 0; i < value.length; i += 1) {
		const valueChar = value[value.length - 1 - i];
		if (i === 2) {
			newCurrency = `,${newCurrency}`;
		} else if (i > 3 && !((i - 2) % 3)) {
			newCurrency = `.${newCurrency}`;
		}
		newCurrency = valueChar + newCurrency;
	}
	return `R$ ${isNegative ? '-' : ''}${newCurrency}`;
};
