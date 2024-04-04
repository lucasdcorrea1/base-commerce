import { useProductContext } from '@/contexts/ProductContext';
import React from 'react';
import { MyProductList, MyButton, AnimatedImage } from './ProductStyle';
import MyCarouselComponent from '@/components/CarouselDefault/indes';

const HomeIndex = () => {
	return (
		<>
			<MyCarouselComponent />
			{/* <AnimatedImage
				alt="banana"
				width={200}
				height={200}
				src="https://www.imagensempng.com.br/wp-content/uploads/2022/03/9721-1.png"
			></AnimatedImage> */}

			{/* new age */}
			{/* <MyButton>butom</MyButton> */}
			{/* <MyProductList products={products} /> */}
		</>
	);
};

export default HomeIndex;
