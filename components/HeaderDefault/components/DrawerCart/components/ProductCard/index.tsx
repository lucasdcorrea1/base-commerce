import React, { useState } from 'react';

import {
	MuiContainer,
	MuiGrid,
	MuiIconButtonQuantity,
	MuiImage,
	MuiPaper,
	MuiTypography,
	PriceCounter,
	PriceProduct,
	TitleProduct,
} from './style';
import 'react-multi-carousel/lib/styles.css';

import { Add, Close, Remove } from '@mui/icons-material';
import { toMoney } from '@/utils/mask';

type ProductCardProps = {
	title?: string;
	price: number;
	src: string;
};

const ProductCard = ({ title, price, src }: ProductCardProps) => {
	const [quantity, setQuantity] = useState<number>(1);

	const handleAddItem = () => {
		setQuantity(quantity + 1);
	};

	const handleRemoveItem = () => {
		setQuantity(quantity - 1);
	};

	return (
		<>
			<MuiPaper elevation={0}>
				<MuiGrid container>
					<MuiGrid item xs={1} display="flex" flexDirection="column" alignItems="center" alignContent="center" justifyContent="center">
						<MuiIconButtonQuantity variant="outlined" onClick={handleAddItem}>
							<Add fontSize="small" />
						</MuiIconButtonQuantity>
						<MuiTypography variant="subtitle2" textAlign="center" fontWeight={600}>
							{quantity}
						</MuiTypography>
						<MuiIconButtonQuantity variant="outlined" onClick={handleRemoveItem} disabled={quantity <= 1}>
							<Remove fontSize="small" />
						</MuiIconButtonQuantity>
					</MuiGrid>
					<MuiGrid item xs={3} display="flex">
						<MuiContainer>
							<MuiImage src={src} alt="Imagem banner" layout="fill" objectFit="contain" />
						</MuiContainer>
					</MuiGrid>
					<MuiGrid item xs={7} display="flex" flexDirection="column" alignItems="start" justifyContent="center">
						<TitleProduct variant="subtitle2" gutterBottom>
							{title}
						</TitleProduct>
						<PriceCounter variant="subtitle2" gutterBottom fontWeight={200}>
							{toMoney(price)} x {quantity}
						</PriceCounter>
						<PriceProduct variant="subtitle2" gutterBottom fontWeight={700} color="primary">
							{toMoney(price * quantity)}
						</PriceProduct>
					</MuiGrid>
					<MuiGrid item xs={1} display="flex" alignItems="center">
						<MuiIconButtonQuantity
							onClick={() => {
								console.log('remove');
							}}
						>
							<Close fontSize="small" />
						</MuiIconButtonQuantity>
					</MuiGrid>
				</MuiGrid>
			</MuiPaper>
		</>
	);
};

export default ProductCard;
