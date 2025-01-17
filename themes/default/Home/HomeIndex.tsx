import React, { useEffect, useState } from 'react';

import Carousel from '@/components/themes/default/CarouselDefault';
import ServiceList from '@/components/themes/default/ServiceList';
import ProductSlider from '@/components/themes/default/ProductSlider';
import ProductList from '@/components/themes/default/ProductList';
import PromotionalBanner from '@/components/themes/default/PromotionalBanner';
import PromotionalBanner2 from '@/components/themes/default/PromotionalBanner2';
import ModalNewsletter from '@/components/themes/default/ModalNewsletter';

import { useHomeContext } from '@/contexts/HomeContext';
import MarqueeText from '@/components/themes/default/ScrollingBanner';

const HomeIndex = () => {
	const { home } = useHomeContext();

	const { products } = home;

	const [openModalNewsletter, setOpenModalNewsletter] = useState(false);
	const handleCloseModalNewsLetter = () => setOpenModalNewsletter(false);

	return (
		<>
			<ModalNewsletter open={openModalNewsletter} onClose={handleCloseModalNewsLetter} />
			<Carousel />
			<ServiceList />
			<ProductSlider products={products} title="Promoção Verão 2022" />
			<ProductSlider products={products} title="Black Friday" />
			<PromotionalBanner src="/assets/images/banners/promo_01.jpg" />
			<ProductList xs={6} priority="component" products={products} title="Mais vendidos" maxItems={6} />
			<PromotionalBanner2 src="https://bazaar.ui-lib.com/assets/images/products/bg-gradient.png" />
			<PromotionalBanner src="/assets/images/banners/promo_02.jpeg" />
		</>
	);
};

export default HomeIndex;
