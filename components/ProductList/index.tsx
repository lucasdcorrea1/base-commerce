import React from 'react';
import MultiCarousel from 'react-multi-carousel';

import 'react-multi-carousel/lib/styles.css';
import { MuiButton, MuiContainerBody, MuiContainerPadding, MuiTypography } from './style';
import MuiContainer from '../shared/MuiContainer';

import { KeyboardArrowRight } from '@mui/icons-material';
import ProductCard from '../ProductCard';
import { Grid } from '@mui/material';

type ProductList = {
	title?: string;
	maxItems?: number;
};

const ProductList = ({ title, maxItems }: ProductList) => {
	const products = [
		{
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
			title: 'Camiseta preta e branca',
			price: 'R$ 99,99',
			rating: 3.5,
		},
		{
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
			title: 'Camiseta aconchegante verde',
			price: 'R$ 299,99',
			rating: 4.5,
		},
		{
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
			title: 'Roupa Amarela Casual',
			price: 'R$ 59,99',
			rating: 4.5,
		},
		{
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
			title: 'Calça Jeans',
			price: 'R$ 119,99',
			rating: 4.5,
		},
		{
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
			title: 'Camiseta preta e branca',
			price: 'R$ 99,99',
			rating: 3.5,
		},
		{
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
			title: 'Camiseta aconchegante verde',
			price: 'R$ 299,99',
			rating: 4.5,
		},
		{
			src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
			title: 'Roupa Amarela Casual',
			price: 'R$ 59,99',
			rating: 4.5,
		},
		{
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
			<MuiContainer>
				<Grid container spacing={1}>
					{products.slice(0, maxItems ? maxItems : products.length).map(product => (
						<Grid item xs={6} md={4} lg={2}>
							<ProductCard buttonText="Ver" src={product.src} title={product.title} price={product.price} rating={product.rating} />
						</Grid>
					))}
				</Grid>
			</MuiContainer>
		</MuiContainerBody>
	);
};

export default ProductList;
