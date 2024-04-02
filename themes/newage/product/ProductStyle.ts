import MuiButton from '@/components/Button';
import ProductList from '@/components/ProductList';
import styled, { keyframes } from 'styled-components';
import Image from 'next/image';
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

// Keyframes para a rotação e mudança de cor
const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const changeColors = keyframes`
  0% { filter: hue-rotate(0deg); }
  50% { filter: hue-rotate(180deg); }
  100% { filter: hue-rotate(360deg); }
`;

// Componente de imagem estilizado com animações
export const AnimatedImage = styled(Image)`
	animation: ${rotate} 5s linear infinite, ${changeColors} 8s linear infinite;
`;
