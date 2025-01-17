import React from 'react';
import MultiCarousel from 'react-multi-carousel';

import 'react-multi-carousel/lib/styles.css';
import { MuiButton, MuiContainerBody, MuiContainerPadding, MuiTypography } from './style';
import MuiContainer from '../../../shared/MuiContainer';

import { KeyboardArrowRight } from '@mui/icons-material';
import ProductCard from '../ProductCard';

import { Grid, Skeleton, useMediaQuery, useTheme } from '@mui/material';
import ProductCardSkeleton from '../ProductCard/Skeleton';
import { Product } from '@/models/ProductInterface';
import { useRouter } from 'next/router';

type ProductSliderProps = {
	title?: string;
	loading?: boolean;
	products: Product[];
};

const ProductSlider = ({ title, products, loading }: ProductSliderProps) => {
	const router = useRouter();
	const theme = useTheme();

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
	const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // telas pequenas: abaixo de 600px
	const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md')); // telas médias: entre 600px e 960px
	const isDesktop = useMediaQuery(theme.breakpoints.up('md')); // telas grandes: acima de 960px

	// Decide quantos skeletons renderizar baseado no tamanho da tela
	let skeletonsToRender = 4; // Padrão para desktop
	if (isMobile) {
		skeletonsToRender = 1; // Apenas 1 para mobile
	} else if (isTablet) {
		skeletonsToRender = 3; // 3 para tablet
	}

	if (loading)
		return (
			<MuiContainerBody>
				<MuiContainerPadding>
					<Skeleton variant="rounded" width="100%" height={30} />
				</MuiContainerPadding>
				<Grid container>
					{Array.from({ length: skeletonsToRender }, (_, index) => (
						<Grid item md={3} xs={12} key={index}>
							<ProductCardSkeleton />
						</Grid>
					))}
				</Grid>
			</MuiContainerBody>
		);
	return (
		<MuiContainerBody>
			<MuiContainerPadding>
				<MuiTypography variant="h5" fontWeight={900}>
					{title}
					<MuiButton variant="text" onClick={() => router.push('/produtos')}>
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
					<MuiContainer key={product.id}>
						<ProductCard product={product} />
					</MuiContainer>
				))}
			</MultiCarousel>
		</MuiContainerBody>
	);
};

export default ProductSlider;
