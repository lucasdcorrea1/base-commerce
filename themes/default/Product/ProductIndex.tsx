import React, { useEffect, useState } from 'react';
import { Grid, Paper, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { MuiBox, MuiDrawer, MuiFab, MuiPaper } from './ProductStyle';
import { FilterAltOutlined } from '@mui/icons-material';
import { useProductContext } from '@/contexts/ProductContext';
import ProductList from '@/components/themes/default/ProductList';
import ProductFilter from '@/components/themes/default/ProductFilter';
import MuiContainer from '@/components/shared/MuiContainer';
import { useParams } from 'next/navigation';

const ProductIndex = () => {
	const theme = useTheme();
	const { products, loading, fetchProducts } = useProductContext();

	const params = useParams<{ categoryName: string }>();

	const [drawer, setDrawer] = useState<boolean>(false);
	const [isFetching, setIsFetching] = useState<boolean>(false);

	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => setDrawer(false);

	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const handleScroll = () => {
		if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 100 && !isFetching && !loading) {
			setIsFetching(true);
			fetchProducts().then(() => setIsFetching(false));
		}
	};

	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, [isFetching, loading]);

	useEffect(() => {
		if (!products.length) fetchProducts({ categoryName: params?.categoryName || '' });
	}, []);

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
					<ProductList
						priority="h2"
						title={params?.categoryName ?? 'Nossos Produtos'}
						loading={loading}
						products={products}
						xs={6}
						lg={4}
					/>
				</Grid>
			</Grid>
		</MuiContainer>
	);
};

export default ProductIndex;
