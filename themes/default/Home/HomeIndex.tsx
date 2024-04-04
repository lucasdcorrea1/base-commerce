import React from 'react';

import Carousel from '@/components/CarouselDefault';
import ServiceList from '@/components/ServiceList';
import ProductList from '@/components/ProductSlider';

const HomeIndex = () => {
	return (
		<>
			<Carousel />
			<ServiceList />

			<ProductList title="Promoção Verão 2022" />
			<ProductList title="Black Friday" />

			{/* <AnimatedImage
				alt="banana"
				width={200}
				height={200}
				src="https://www.imagensempng.com.br/wp-content/uploads/2022/03/9721-1.png"
			></AnimatedImage> */}
		</>
	);
};

export default HomeIndex;
