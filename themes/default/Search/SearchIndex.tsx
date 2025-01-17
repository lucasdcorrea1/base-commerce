// theme/default/Search.tsx

import React, { useState } from 'react';
import { Grid, Button, Typography } from '@mui/material';

import { useProductContext } from '@/contexts/ProductContext';

import ProductList from '@/components/themes/default/ProductList';

import MuiContainer from '@/components/shared/MuiContainer';
import { MuiBox, MuiGridEmptySpace, MuiTextField } from './style';

const ProductSearch = () => {
	const { products, loading, fetchProducts } = useProductContext();
	const [searchTerm, setSearchTerm] = useState('');

	const handleSearch = () => fetchProducts({ search: searchTerm });

	return (
		<MuiContainer>
			<Grid container spacing={2}>
				<MuiBox>
					<Typography variant="h2">O que procura?</Typography>

					<MuiTextField
						label="Buscar produto, cor, tamanho..."
						variant="standard"
						value={searchTerm}
						onChange={e => setSearchTerm(e.target.value)}
					/>

					<Grid alignItems="center" display="flex">
						<Button variant="contained" onClick={handleSearch}>
							Buscar
						</Button>
					</Grid>
				</MuiBox>

				{products.length > 0 ? (
					<Grid item xs={12}>
						<ProductList priority="h2" title="Resultados" loading={loading} products={products} xs={6} lg={2} />
					</Grid>
				) : !searchTerm ? (
					<MuiGridEmptySpace />
				) : (
					<MuiGridEmptySpace>
						<Typography variant="h2">Nenhum produto encontrado</Typography>
					</MuiGridEmptySpace>
				)}
			</Grid>
		</MuiContainer>
	);
};

export default ProductSearch;
