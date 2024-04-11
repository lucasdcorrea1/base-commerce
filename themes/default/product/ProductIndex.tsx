import React from 'react';

import MuiContainer from '@/components/shared/MuiContainer';
import { useProductContext } from '@/contexts/ProductContext';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { MuiFab } from './ProductStyle';
import { FilterAltOutlined } from '@mui/icons-material';
import ProductList from '@/components/ProductList';

const ProductIndex = () => {
	const theme = useTheme();
	const { products } = useProductContext();

	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));
	return (
		<MuiContainer>
			{!isLargeScreen && (
				<MuiFab variant="extended" color="secondary">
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
		</MuiContainer>
	);
};

export default ProductIndex;
