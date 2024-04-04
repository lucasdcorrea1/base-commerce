import React from 'react';
import MuiContainerShared from '@/components/shared/MuiContainer';

import { MuiButton, MuiContainer, MuiImage, MuiPaper, MuiRatting, PriceProduct, TitleProduct } from './style';
import 'react-multi-carousel/lib/styles.css';

type ProductCardProps = {
	title?: string;
	price?: string;
	imgUrl: string;
	rating?: number;
};

const ProductCard = ({ title, price, imgUrl, rating }: ProductCardProps) => {
	return (
		<MuiContainerShared>
			<MuiPaper>
				<MuiContainer>
					<MuiImage src={imgUrl} alt="Imagem banner" layout="fill" objectFit="contain" />
				</MuiContainer>

				<TitleProduct variant="subtitle2" gutterBottom>
					{title}
				</TitleProduct>

				<PriceProduct variant="subtitle1" gutterBottom fontWeight="bold">
					{price}
				</PriceProduct>
				<MuiRatting value={rating} precision={0.5} />
				<MuiButton variant="outlined" disableElevation>
					Adicionar no Carrinho
				</MuiButton>
			</MuiPaper>
		</MuiContainerShared>
	);
};

export default ProductCard;
