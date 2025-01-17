import React, { useEffect, useState } from 'react';

import Carousel from '@/components/themes/neon/CarouselDefault';
import ServiceList from '@/components/themes/neon/ServiceList';
import ProductSlider from '@/components/themes/neon/ProductSlider';
import ProductList from '@/components/themes/neon/ProductList';
import PromotionalBanner from '@/components/themes/neon/PromotionalBanner';
import PromotionalBanner2 from '@/components/themes/neon/PromotionalBanner2';
import ModalNewsletter from '@/components/themes/neon/ModalNewsletter';

import { useHomeContext } from '@/contexts/HomeContext';
import MarqueeText from '@/components/themes/neon/ScrollingBanner';
import MarqueeTextSecondary from '@/components/themes/neon/ScrollingBanner2';

const HomeIndex = () => {
	const { home } = useHomeContext();

	const { products } = home;

	const [openModalNewsletter, setOpenModalNewsletter] = useState(false);
	const handleCloseModalNewsLetter = () => setOpenModalNewsletter(false);

	return (
		<>
			<ModalNewsletter open={openModalNewsletter} onClose={handleCloseModalNewsLetter} />
			<Carousel />
			{/* <ServiceList /> */}
			<ProductSlider products={products} title="Animes" />
			<MarqueeText />
			{/* <ProductSlider products={products} title="Black Friday" /> */}
			{/* <PromotionalBanner src="/assets/images/banners/promo_01.jpg" /> */}
			<ProductList xs={6} priority="component" products={products} title="Mais vendidos" maxItems={6} />
			{/* <PromotionalBanner2 src="https://bazaar.ui-lib.com/assets/images/products/bg-gradient.png" /> */}
			<PromotionalBanner />
			<MarqueeTextSecondary />
		</>
	);
};

export default HomeIndex;
