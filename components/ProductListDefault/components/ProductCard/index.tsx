import React from 'react';
import MuiContainerShared from '@/components/shared/MuiContainer';

import { MuiButton, MuiContainer, MuiImage, MuiPaper, MuiRatting, PriceProduct, TitleProduct } from './style';
import 'react-multi-carousel/lib/styles.css';

type CarouselCardProps = {
	title?: string;
	price?: string;
	imgUrl: string;
	rating?: number;
};

const CarouselCard = ({ title, price, imgUrl, rating }: CarouselCardProps) => {
	return (
		<MuiContainerShared>
			<MuiPaper>
				<MuiContainer>
					<MuiImage src={imgUrl} alt="Imagem banner" layout="fill" objectFit="contain" />
				</MuiContainer>

				<TitleProduct>{title}</TitleProduct>

				<PriceProduct>{price}</PriceProduct>
				<MuiRatting value={rating} />
				<MuiButton>Adicionar no Carrinho</MuiButton>
			</MuiPaper>
		</MuiContainerShared>
	);
};

export default CarouselCard;
