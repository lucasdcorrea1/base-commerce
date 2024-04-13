import React from 'react';

import 'react-multi-carousel/lib/styles.css';
import { MuiButton, MuiContainerBody, MuiContainerPadding, MuiTypography } from './style';
import MuiContainer from '../shared/MuiContainer';

import { KeyboardArrowRight } from '@mui/icons-material';
import ProductCard from '../ProductCard';
import { Grid, Skeleton } from '@mui/material';

import ProductListSkeleton from './Skeleton';
import { Product } from '@/models/ProductInterface';

type ProductListProps = {
	title?: string;
	maxItems?: number;
	loading: boolean;
	products: Product[];
	xs?: number;
	priority: 'h2' | 'component';
};

const ProductList = ({ title, maxItems, loading, products, priority, xs }: ProductListProps) => {
	if (loading) {
		return (
			<MuiContainerBody>
				<MuiContainerPadding>
					<MuiTypography>
						<Skeleton variant="rounded" width="100%" height={30} />
					</MuiTypography>
				</MuiContainerPadding>
				<MuiContainer>
					<Grid container spacing={1}>
						{Array.from({ length: 6 }, (_, index) => (
							<Grid item xs={xs ?? 6} md={4} lg={2}>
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
				<MuiTypography variant={priority === 'h2' ? 'h2' : 'h6'} fontWeight={900}>
					{title}
					{priority === 'component' && (
						<MuiButton variant="text">
							Ver tudo
							<KeyboardArrowRight fontSize="small" />
						</MuiButton>
					)}
				</MuiTypography>
			</MuiContainerPadding>
			<MuiContainer>
				<Grid container spacing={1}>
					{products.slice(0, maxItems ? maxItems : products.length).map(product => (
						<Grid item xs={xs ?? 12} md={4} lg={2}>
							<ProductCard
								key={product.id}
								buttonText="Adicionar Carrinho"
								id={product.id}
								src={product.src}
								title={product.title}
								price={product.price}
								rating={product.rating}
							/>
						</Grid>
					))}
				</Grid>
			</MuiContainer>
		</MuiContainerBody>
	);
};

export default ProductList;
