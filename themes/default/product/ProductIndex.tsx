import React, { useState } from 'react';

import { Grid, Paper, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { MuiBox, MuiDrawer, MuiFab, MuiPaper } from './ProductStyle';
import { FilterAltOutlined } from '@mui/icons-material';

import { useProductContext } from '@/contexts/ProductContext';

import ProductList from '@/components/ProductList';
import ProductFilter from '@/components/ProductFilter';
import MuiContainer from '@/components/shared/MuiContainer';

const ProductIndex = () => {
	const theme = useTheme();
	const { products } = useProductContext();

	const [drawer, setDrawer] = useState<boolean>(false);
	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => setDrawer(false);

	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	return (
		<MuiContainer>
			<MuiDrawer anchor="bottom" open={drawer} onClose={handleCloseDrawer}>
				<MuiBox>
					<ProductFilter onClose={handleCloseDrawer} />
				</MuiBox>
			</MuiDrawer>
			{!isLargeScreen && (
				<MuiFab onClick={openDrawer} variant="extended" color="secondary">
					<FilterAltOutlined sx={{ mr: 1 }} />
					Filtros
				</MuiFab>
			)}
			<Grid container spacing={2}>
				{isLargeScreen && (
					<Grid item xs={3}>
						<MuiPaper>
							<ProductFilter onClose={handleCloseDrawer} />
						</MuiPaper>
					</Grid>
				)}
				<Grid item xs={isLargeScreen ? 9 : 12}>
					<ProductList priority="h2" title="Nossos Produtos" loading={false} products={products} xs={6} lg={4} />
				</Grid>
			</Grid>

			{/* <AnimatedImage
				alt="banana"
				width={200}
				height={200}
				src="https://www.imagensempng.com.br/wp-content/uploads/2022/03/9721-1.png"
			></AnimatedImage> */}
		</MuiContainer>
	);
};

export default ProductIndex;
