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
	const { addCheckoutItem } = useCheckoutContext();

	const [modal, setModal] = useState<boolean>(false);
	const openModal = () => setModal(true);
	const handleCloseModal = () => {
		setModal(false);
		setProductModal({} as Product);
	};

	const findProduct = (id: number) => {
		return products.find(product => product.id === id);
	};

	const [productModal, setProductModal] = useState({} as Product);

	const handleOpenModalProduct = (id: number) => {
		const product = findProduct(id);
		if (product) {
			setProductModal(product);
			openModal();
		}
	};

	const handleAddToCart = () => {
		addCheckoutItem({
			id: productModal.id,
			title: productModal.title,
			price: productModal.price,
			src: productModal.src,
			quantity: 1,
		});
		handleCloseModal();
	};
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
			<Dialog fullWidth open={modal} onClose={handleCloseModal}>
				<DialogTitle display="flex" justifyContent="end">
					<IconButton onClick={handleCloseModal}>
						<Close />
					</IconButton>
				</DialogTitle>
				<DialogContent>
					<Grid container spacing={1}>
						<Grid item xs={12}>
							<Box minHeight={150}>
								<MuiContainer>
									<Box height={300} position="relative">
										<MuiImage src={productModal.src} alt="Imagem banner" layout="fill" objectFit="contain" />
									</Box>
								</MuiContainer>
							</Box>
						</Grid>
						<Grid item xs={12}>
							<Box>
								<MuiContainer>
									<Typography variant="h6" fontWeight={700}>
										{productModal.title}
									</Typography>
									<Typography color="primary" variant="subtitle2" fontWeight={700}>
										{toMoney(productModal.price)}
									</Typography>
									<Rating value={productModal.rating} readOnly />
									<Typography variant="subtitle1">{productModal.description}</Typography>
								</MuiContainer>
							</Box>
						</Grid>
					</Grid>
					<Box>
						<Button onClick={handleAddToCart} variant="contained" fullWidth>
							Adicionar ao carrinho
						</Button>
					</Box>
				</DialogContent>
			</Dialog>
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
				<Grid container spacing={1} xs={12} md={12} lg={12}>
					{products.slice(0, maxItems ? maxItems : products.length).map(product => (
						<Grid item xs={xs ?? 12} md={md ?? 4} lg={lg ?? 2}>
							<ProductCard
								onClick={handleOpenModalProduct}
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
