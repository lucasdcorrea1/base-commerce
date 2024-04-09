import React from 'react';

import { MuiButton, MuiContainer, MuiImage, MuiPaper, MuiRatting, PriceProduct, TitleProduct } from './style';
import 'react-multi-carousel/lib/styles.css';
import { toMoney } from '@/utils/mask';
import { useCartContext } from '@/contexts/CartContext';

type ProductCardProps = {
	id: number;
	title: string;
	price: number;
	src: string;
	rating?: number;
	buttonText?: string;
};

const ProductCard = ({ id, title, price, src, rating, buttonText }: ProductCardProps) => {
	const { addToCart } = useCartContext();

	const handleAddToCart = () => {
		addToCart({ id: id, title: title, src: src, price, quantity: 1 });
	};
	return (
		<>
			<MuiPaper elevation={0}>
				<MuiContainer>
					<MuiImage src={src} alt="Imagem banner" layout="fill" objectFit="contain" />
				</MuiContainer>

				<TitleProduct variant="subtitle2" gutterBottom>
					{title}
				</TitleProduct>

				<PriceProduct variant="subtitle1" gutterBottom fontWeight="bold">
					{toMoney(price)}
				</PriceProduct>
				<MuiRatting value={rating} precision={0.5} />
				<MuiButton variant="outlined" disableElevation onClick={handleAddToCart}>
					{buttonText ? buttonText : 'Adicionar no Carrinho'}
				</MuiButton>
			</MuiPaper>
		</>
	);
};

export default ProductCard;
