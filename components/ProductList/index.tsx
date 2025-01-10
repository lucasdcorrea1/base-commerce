import React, { useState } from 'react';

import 'react-multi-carousel/lib/styles.css';
import { MuiButton, MuiContainerBody, MuiContainerPadding, MuiImage, MuiTypography } from './style';
import MuiContainer from '../shared/MuiContainer';

import { Close, KeyboardArrowRight } from '@mui/icons-material';
import ProductCard from '../ProductCard';
import { Box, Button, Dialog, DialogContent, DialogTitle, Grid, IconButton, Paper, Rating, Skeleton, Typography } from '@mui/material';

import ProductListSkeleton from './Skeleton';
import { Product } from '@/models/ProductInterface';
import { toMoney } from '@/utils/mask';
import { useCheckoutContext } from '@/contexts/CheckoutContext';
import { useRouter } from 'next/router';

type ProductListProps = {
	title?: string;
	maxItems?: number;
	loading: boolean;
	products: Product[];
	xs?: number;
	md?: number;
	lg?: number;
	priority: 'h2' | 'component';
};

const ProductList = ({ title, maxItems, loading, products, priority, xs, md, lg }: ProductListProps) => {
	const router = useRouter();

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
							<Grid key={index} item xs={xs ?? 6} md={4} lg={2}>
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
						<MuiButton variant="text" onClick={() => router.push('/produto')}>
							Ver tudo
							<KeyboardArrowRight fontSize="small" />
						</MuiButton>
					)}
				</MuiTypography>
			</MuiContainerPadding>
			<MuiContainer>
				<Grid container spacing={1} xs={12} md={12} lg={12}>
					{products.slice(0, maxItems ? maxItems : products.length).map(product => (
						<Grid key={product.id} item xs={xs ?? 12} md={md ?? 4} lg={lg ?? 2}>
							<ProductCard buttonText="Adicionar Carrinho" product={product} />
						</Grid>
					))}
				</Grid>
			</MuiContainer>
		</MuiContainerBody>
	);
};

export default ProductList;
