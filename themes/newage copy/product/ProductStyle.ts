import MuiButton from '@/components/Button';
import ProductList from '@/components/ProductList';
import styled from 'styled-components';

// Estilizando o componente Button do MUI
export const MyProductList = styled(ProductList)`
	display: flex;
	flex-direction: row;
	height: 300px;
	&& {
		background-color: blue;
	}
	& .MuiCard-root {
		background-color: blue !important;
	}
	height: 48;
	padding: 0 30px;
`;

export const MyButton = styled(MuiButton).attrs({ variant: 'contained' })`
	&& {
		background-color: orange;
		color: white;
	}
`;
