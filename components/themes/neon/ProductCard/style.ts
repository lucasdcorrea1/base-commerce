import { Box, Button, Paper, Rating, Typography } from '@mui/material';
import Image from 'next/image';
import { styled } from '@mui/material/styles';

// "Card" principal
export const MuiPaper = styled(Paper)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	border: `1px solid ${theme.palette.divider}`,
	padding: theme.spacing(2),
	position: 'relative',
	width: '100%',
	minHeight: 250,
}));

// Título do produto
export const TitleProduct = styled(Typography)(({ theme }) => ({
	fontWeight: 600,
	textTransform: 'uppercase',
	marginBottom: theme.spacing(1),
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	display: '-webkit-box',
	WebkitLineClamp: 2,
	WebkitBoxOrient: 'vertical',
}));

export const ProductPrice = styled(Box)({
	display: 'flex',
	alignItems: 'center',
	gap: 8,
});

// Preço principal
export const PriceProduct = styled(Typography)({
	textAlign: 'left',
});

// Preço com desconto
export const PriceDiscountProduct = styled(Typography)({
	textAlign: 'left',
	margin: 0,
	textDecoration: 'line-through',
	opacity: 0.7,
});

// Rating (se necessário)
export const MuiRatting = styled(Rating)({});

// Botão principal
export const MuiButton = styled(Button)(({ theme }) => ({
	textTransform: 'none',
	borderRadius: 24,
	padding: theme.spacing(1, 2),
	// Ajustar a largura conforme necessário
}));

// Container para imagem
export const MuiContainer = styled(Box)({
	flexGrow: 1,
	width: '100%',
	position: 'relative',
});

// Imagem do produto
export const MuiImage = styled(Image)({});
