import { cpf, cnpj } from 'cpf-cnpj-validator';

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

export function toPhone(v: any) {
	let r = v.replace(/\D/g, '');
	r = r.replace(/^0/, '');

	if (r.length >= 11) {
		r = r.replace(/^([0-9][0-9])([0-9]{5})([0-9]{4}).*/, '($1) $2-$3');
	} else if (r.length > 7) {
		r = r.replace(/^([0-9][0-9])([0-9]{4})([0-9]{0,4}).*/, '($1) $2-$3');
	} else if (r.length > 2) {
		r = r.replace(/^([0-9][0-9])([0-9]{0,5})/, '($1) $2');
	} else if (v.trim() !== '') {
		r = r.replace(/^([0-9]*)/, '($1)');
	}
	return r;
}
export const toPercent = (percent: any) => {
	const value = toFloat(
		String(percent)
			.replace(',', '.')
			.replace(/[^\d.]/g, '')
	).replace('.', ',');
	return `% ${value}`;
};
export const toCPF = (value: any) => {
	let parsedValue = String(value);
	if (parsedValue.length > 3) {
		parsedValue = `${parsedValue.substring(0, 3)}.${parsedValue.substring(3)}`;
	}
	if (parsedValue.length > 7) {
		parsedValue = `${parsedValue.substring(0, 7)}.${parsedValue.substring(7)}`;
	}
	if (parsedValue.length > 11) {
		parsedValue = `${parsedValue.substring(0, 11)}-${parsedValue.substring(11)}`;
	}
	if (parsedValue.length > 14) {
		parsedValue = parsedValue.substring(0, 14);
	}
	return parsedValue;
};

export const toCNPJ = (value: any) => {
	let parsedValue = String(value);

	if (parsedValue.length > 2) {
		parsedValue = `${parsedValue.substring(0, 2)}.${parsedValue.substring(2)}`;
	}
	if (parsedValue.length > 6) {
		parsedValue = `${parsedValue.substring(0, 6)}.${parsedValue.substring(6)}`;
	}
	if (parsedValue.length > 10) {
		parsedValue = `${parsedValue.substring(0, 10)}/${parsedValue.substring(10)}`;
	}
	if (parsedValue.length > 15) {
		parsedValue = `${parsedValue.substring(0, 15)}-${parsedValue.substring(15)}`;
	}
	if (parsedValue.length > 18) {
		parsedValue = parsedValue.substring(0, 18);
	}
	return parsedValue;
};

export const toCPFCNPJ = (value: any) => {
	let result;

	if (cpf.isValid(value)) {
		result = cpf.format(value);
	} else if (cnpj.isValid(value)) {
		result = cnpj.format(value);
	} else {
		result = value;
		// if the document is not valid it will return the input unaltered
	}

	return result;
};

export const isDocumentValid = (value: any) => {
	if (cpf.isValid(value) || cnpj.isValid(value)) {
		return true;
	} else {
		return false;
	}
};

export const isEmailvalid = (value: any) => {
	return /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value);
};

export const checkCPForCNPJ = (value: any) => {
	let result;

	if (cpf.isValid(value)) {
		result = 'CPF';
	} else if (cnpj.isValid(value)) {
		result = 'CNPJ';
	} else {
		result = 'CPF/CNPJ';
		// if the document is not valid it will return both cpf and cnpj, since the result will not be formated
	}

	return result;
};

export const toCEP = (value: any) => {
	let parsedValue = String(value);
	if (!parsedValue.match('-')) {
		if (parsedValue.length > 5) {
			parsedValue = `${parsedValue.substring(0, 5)}-${parsedValue.substring(5)}`;
		}
		if (parsedValue.length > 9) {
			parsedValue = parsedValue.substring(0, 9);
		}
	}
	return parsedValue;
};
