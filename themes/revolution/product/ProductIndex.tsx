import ProductList from '@/components/ProductList';
import { useProductContext } from '@/contexts/ProductContext';
import React from 'react';

const ProductIndex = () => {
	const { products } = useProductContext();

	return (
		<>
			<ProductList products={products} />
		</>
	);
};

export default ProductIndex;
