import React from 'react';
import MultiCarousel from 'react-multi-carousel';

import 'react-multi-carousel/lib/styles.css';
import { MuiButton, MuiContainerBody, MuiContainerPadding, MuiTypography } from './style';
import MuiContainer from '../shared/MuiContainer';

import { KeyboardArrowRight } from '@mui/icons-material';
import ProductCard from '../ProductCard';

type ProductSliderProps = {
	title?: string;
};

const ProductSlider = ({ title }: ProductSliderProps) => {
	const responsive = {
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 4,
			slidesToSlide: 1,
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 2,
			slidesToSlide: 1,
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 1,
			slidesToSlide: 1,
		},
	};

	const products = [
		{
			id: 1,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
			title: 'Camiseta preta e branca',
			price: 'R$ 99,99',
			rating: 3.5,
		},
		{
			id: 2,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
			title: 'Camiseta aconchegante verde',
			price: 'R$ 299,99',
			rating: 4.5,
		},
		{
			id: 3,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
			title: 'Roupa Amarela Casual',
			price: 'R$ 59,99',
			rating: 4.5,
		},
		{
			id: 4,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
			title: 'Calça Jeans',
			price: 'R$ 119,99',
			rating: 4.5,
		},
		{
			id: 5,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
			title: 'Camiseta preta e branca',
			price: 'R$ 99,99',
			rating: 3.5,
		},
		{
			id: 6,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
			title: 'Camiseta aconchegante verde',
			price: 'R$ 299,99',
			rating: 4.5,
		},
		{
			id: 7,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
			title: 'Roupa Amarela Casual',
			price: 'R$ 59,99',
			rating: 4.5,
		},
		{
			id: 8,
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
			title: 'Calça Jeans',
			price: 'R$ 119,99',
			rating: 4.5,
		},
	];

	return (
		<MuiContainerBody>
			<MuiContainerPadding>
				<MuiTypography variant="h5" fontWeight={900}>
					{title}
					<MuiButton variant="text">
						Ver tudo
						<KeyboardArrowRight fontSize="small" />
					</MuiButton>
				</MuiTypography>
			</MuiContainerPadding>
			<MultiCarousel
				arrows={true}
				swipeable={true}
				draggable={true}
				responsive={responsive}
				ssr={true}
				infinite={true}
				autoPlay={false}
				keyBoardControl={true}
				transitionDuration={1500}
			>
				{products.map(product => (
					<MuiContainer>
						<ProductCard src={product.src} title={product.title} price={product.price} rating={product.rating} />
					</MuiContainer>
				))}
			</MultiCarousel>
		</MuiContainerBody>
	);
};

export default ProductSlider;
