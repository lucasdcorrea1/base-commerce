import React, { useState } from 'react';

import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { MuiBox, MuiDrawer, MuiFab } from './ProductStyle';
import { FilterAltOutlined } from '@mui/icons-material';

import { useProductContext } from '@/contexts/ProductContext';

import ProductList from '@/components/ProductList';
import ProductFilter from '@/components/ProductFilter';

const ProductIndex = () => {
	const theme = useTheme();
	const { products } = useProductContext();

	const [drawer, setDrawer] = useState<boolean>(false);
	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => setDrawer(false);

	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	return (
		<>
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
			<ProductList priority="h2" title="Nossos Produtos" loading={false} products={products} xs={12} />

			{/* <AnimatedImage
				alt="banana"
				width={200}
				height={200}
				src="https://www.imagensempng.com.br/wp-content/uploads/2022/03/9721-1.png"
			></AnimatedImage> */}
		</>
	);
};

export default ProductIndex;
