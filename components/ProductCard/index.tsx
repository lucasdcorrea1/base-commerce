import React, { useState } from 'react';

import { MuiButton, MuiContainer, MuiImage, MuiPaper, MuiRatting, PriceDiscountProduct, PriceProduct, TitleProduct } from './style';
import 'react-multi-carousel/lib/styles.css';
import { toMoney } from '@/utils/mask';
import { useCheckoutContext } from '@/contexts/CheckoutContext';
import { Box, Button, Dialog, DialogContent, DialogTitle, Grid, IconButton, Rating, Typography } from '@mui/material';
import { Close, FavoriteBorderOutlined, RemoveRedEye } from '@mui/icons-material';
import { Product } from '@/models/ProductInterface';

type ProductCardProps = {
	product: Product;
	buttonText?: string;
};

const ProductCard = ({ buttonText, product }: ProductCardProps) => {
	const { addCheckoutItem } = useCheckoutContext();

	const { id, name, images, price, priceDiscount, rating, description } = product;
	const handleAddToCart = () => {
		addCheckoutItem({ id, name, src: images.find(image => image.isMain)?.url || '', price: priceDiscount || price, quantity: 1 });
		handleCloseModal();
	};

	// Modal Details
	const [modal, setModal] = useState<boolean>(false);
	const openModal = () => setModal(true);
	const handleCloseModal = () => setModal(false);

	return (
		<>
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
										<MuiImage src={images.find(image => image.isMain)?.url || ''} alt="Imagem banner" layout="fill" objectFit="contain" />
									</Box>
								</MuiContainer>
							</Box>
						</Grid>
						<Grid item xs={12}>
							<Box>
								<Typography variant="h6" fontWeight={700}>
									{name}
								</Typography>
								<Typography color="primary" variant="subtitle2" fontWeight={700}>
									{toMoney(priceDiscount || price)}
								</Typography>
								<Rating value={rating} readOnly />
								<Typography variant="subtitle1">{description}</Typography>
							</Box>
						</Grid>
						<Grid item xs={12}>
							<Button onClick={handleAddToCart} variant="contained" fullWidth disableElevation>
								Adicionar ao carrinho
							</Button>
						</Grid>
					</Grid>
				</DialogContent>
			</Dialog>
			<MuiPaper elevation={0}>
				<Box position="absolute" right={2} display="flex" flexDirection="column">
					<IconButton sx={{ zIndex: 5 }} onClick={openModal}>
						<RemoveRedEye fontSize="small" />
					</IconButton>
					<IconButton disabled sx={{ zIndex: 5 }} onClick={openModal}>
						<FavoriteBorderOutlined fontSize="small" />
					</IconButton>
				</Box>
				<MuiContainer>
					<MuiImage src={images.find(image => image.isMain)?.url || ''} alt="Imagem banner" layout="fill" objectFit="contain" />
				</MuiContainer>

				<TitleProduct variant="subtitle2" gutterBottom>
					{name}
				</TitleProduct>

				{priceDiscount && (
					<PriceDiscountProduct variant="subtitle2" gutterBottom fontWeight="bold" color="error">
						{toMoney(price)}
					</PriceDiscountProduct>
				)}
				<PriceProduct variant="subtitle1" gutterBottom fontWeight="bold">
					{toMoney(priceDiscount || price)}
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
