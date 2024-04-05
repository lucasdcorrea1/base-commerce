import React from 'react';

import Carousel from '@/components/CarouselDefault';
import ServiceList from '@/components/ServiceList';
import ProductSlider from '@/components/ProductSlider';
import ProductList from '@/components/ProductList';
import PromotionalBanner from '@/components/PromotionalBanner';
import PromotionalBanner2 from '@/components/PromotionalBanner2';

const HomeIndex = () => {
	return (
		<>
			<Carousel />
			<ServiceList />
			<ProductSlider title="Promoção Verão 2022" />
			<ProductSlider title="Black Friday" />
			<PromotionalBanner />
			<ProductList title="Mais vendidos" maxItems={6} />
			<PromotionalBanner2 />
			<PromotionalBanner />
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
