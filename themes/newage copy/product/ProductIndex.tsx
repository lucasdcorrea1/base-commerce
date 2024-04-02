import ProductList from '@/components/ProductList';
import { useProductContext } from '@/contexts/ProductContext';
import { useTheme } from '@emotion/react';
import React from 'react';
import { MyProductList, MyButton } from './ProductStyle';
import MuiButton from '@/components/Button';

const ProductIndex = () => {
	const { products } = useProductContext();

	return (
		<>
			new age
			<MyButton>butom</MyButton>
			<MyProductList products={products} />
		</>
	);
};

export default ProductIndex;
