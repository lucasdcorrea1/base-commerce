import React from 'react';

import 'react-multi-carousel/lib/styles.css';
import { MuiButton, MuiContainerBody, MuiContainerPadding, MuiTypography } from './style';
import MuiContainer from '../shared/MuiContainer';

import { KeyboardArrowRight } from '@mui/icons-material';
import ProductCard from '../ProductCard';
import { Grid, Skeleton } from '@mui/material';
import { Product } from '@/service/api/HomeApi';
import ProductListSkeleton from './Skeleton';

type ProductList = {
	title?: string;
	maxItems?: number;
	loading: boolean;
	products: Product[];
};

const ProductList = ({ title, maxItems, loading, products }: ProductList) => {
	if (loading) {
		return (
			<MuiContainerBody>
				<MuiContainerPadding>
					<MuiTypography variant="h5" fontWeight={900}>
						<Skeleton variant="rounded" width="100%" height={30} />
					</MuiTypography>
				</MuiContainerPadding>
				<MuiContainer>
					<Grid container spacing={1}>
						{Array.from({ length: 6 }, (_, index) => (
							<Grid item xs={6} md={4} lg={2}>
								<ProductListSkeleton />
							</Grid>
						))}
					</Grid>
				</MuiContainer>
			</MuiContainerBody>
		);
	}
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
