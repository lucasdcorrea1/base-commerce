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

import { useCheckoutContext } from '@/contexts/CheckoutContext';

type ProductCardCartProps = {
	id: number;
	title: string;
	priceDiscount?: number;
	maxHeight?: number;
	price: number;
	src: string;
};

const ProductCardCart = ({ id, title, maxHeight, price, priceDiscount, src }: ProductCardCartProps) => {
	const { removeCheckoutItem, updateCheckoutItem, getCheckoutItemQuantity } = useCheckoutContext();

	const handleAddItem = () => {
		const quantityFinal = getCheckoutItemQuantity(id) + 1;
		updateCheckoutItem(id, quantityFinal);
	};

	const handleRemoveItem = () => {
		const quantityFinal = getCheckoutItemQuantity(id) - 1;
		updateCheckoutItem(id, quantityFinal);
	};

	const removeCart = () => {
		removeCheckoutItem(id);
	};
	return (
		<>
			<MuiPaper elevation={0} sx={{ maxHeight: maxHeight ?? 'auto' }}>
				<MuiGrid container>
					<MuiGrid item xs={2} display="flex" flexDirection="column" alignItems="center" alignContent="center" justifyContent="center">
						<MuiIconButtonQuantity variant="outlined" onClick={handleAddItem}>
							<Add fontSize="small" />
						</MuiIconButtonQuantity>
						<MuiTypography variant="subtitle2" textAlign="center" fontWeight={600}>
							{getCheckoutItemQuantity(id)}
						</MuiTypography>
						<MuiIconButtonQuantity variant="outlined" onClick={handleRemoveItem} disabled={getCheckoutItemQuantity(id) <= 1}>
							<Remove fontSize="small" />
						</MuiIconButtonQuantity>
					</MuiGrid>
					<MuiGrid item xs={3} display="flex">
						<MuiContainer>
							<MuiImage src={src} alt="Imagem banner" layout="fill" objectFit="contain" />
						</MuiContainer>
					</MuiGrid>
					<MuiGrid item xs={6} display="flex" flexDirection="column" alignItems="start" justifyContent="center">
						<TitleProduct variant="subtitle2" gutterBottom>
							{title}
						</TitleProduct>
						<PriceCounter variant="subtitle2" gutterBottom fontWeight={200}>
							{toMoney(priceDiscount || price)} x {getCheckoutItemQuantity(id)}
						</PriceCounter>
						<PriceProduct variant="subtitle2" gutterBottom fontWeight={700} color="primary">
							{toMoney(price * getCheckoutItemQuantity(id))}
						</PriceProduct>
					</MuiGrid>
					<MuiGrid item xs={1} display="flex" alignItems="center">
						<MuiIconButtonQuantity onClick={removeCart}>
							<Close fontSize="small" />
						</MuiIconButtonQuantity>
					</MuiGrid>
				</MuiGrid>
			</MuiPaper>
		</>
	);
};

export default ProductCardCart;
