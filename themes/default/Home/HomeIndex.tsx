import React, { useEffect, useState } from 'react';

import Carousel from '@/components/CarouselDefault';
import ServiceList from '@/components/ServiceList';
import ProductSlider from '@/components/ProductSlider';
import ProductList from '@/components/ProductList';
import PromotionalBanner from '@/components/PromotionalBanner';
import PromotionalBanner2 from '@/components/PromotionalBanner2';
import ModalNewsletter from '@/components/ModalNewsletter';

import { useHomeContext } from '@/contexts/HomeContext';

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
