import { styled } from '@mui/material/styles';

import { keyframes } from '@emotion/react';
import { Chip } from '@mui/material';

// Definindo a animação com @emotion/react
const scrollAnimation = keyframes`
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
`;

const blinkAnimation = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

// Componente estilizado que aplicará a animação
export const ScrollingText = styled('div')`
	display: inline-block;
	animation: ${scrollAnimation} 15s linear infinite;
	font-size: 14px;

	/* left: 0; */
`;

export const ScrollingTextSpan = styled('span')`
	color: ${({ theme }) => theme.palette.secondary.main};
	font-weight: 800;
	font-style: italic;
	/* left: 0; */
`;

export const ScrollingBanner = styled('div')`
	position: relative;
	overflow: hidden;
	/* background-color: ${({ theme }) => theme.palette.primary.dark}; */
	background-color: #2b3445;
	color: white;
	padding: 8px 0;
	height: 40px; // Defina uma altura adequada
	display: flex;
	align-items: center;
`;

export const StyledChip = styled(Chip)`
	position: absolute;
	left: 16px;
	height: 28px;
	z-index: 2; // Garante que o Chip fique sobre o texto
	/* background-color: red; */
	animation: ${blinkAnimation} 1s ease-in-out infinite;
`;
