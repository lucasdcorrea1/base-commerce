import React from 'react';

import MuiContainer from '@/components/shared/MuiContainer';
import { useProductContext } from '@/contexts/ProductContext';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { MuiFab, MuiGrid, MuiPageTitle, MuiPaper } from './ProductStyle';
import { FilterAltOutlined } from '@mui/icons-material';
import ProductCard from '@/components/ProductCard';

const ProductIndex = () => {
	const theme = useTheme();
	const { products } = useProductContext();

	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));
	return (
		<MuiContainer>
			<MuiPageTitle variant="h2" fontWeight={700} paddingBottom={2}>
				Nossos Produtos
			</MuiPageTitle>
			{!isLargeScreen && (
				<MuiFab variant="extended" color="secondary">
					<FilterAltOutlined sx={{ mr: 1 }} />
					Filtros
				</MuiFab>
			)}
			<MuiGrid container spacing={2}>
				{isLargeScreen && (
					<MuiGrid item xs={3}>
						<MuiPaper>teste</MuiPaper>
					</MuiGrid>
				)}
				<MuiGrid item xs={isLargeScreen ? 9 : 12}>
					<MuiGrid container spacing={2}>
						{products.map(product => (
							<MuiGrid item xs={12} md={6} lg={4}>
								<ProductCard id={product.id} src={product.src} title={product.title} price={product.price} rating={product.rating} />
							</MuiGrid>
						))}
					</MuiGrid>
				</MuiGrid>
			</MuiGrid>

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
