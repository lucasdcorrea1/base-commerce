import React, { useState } from 'react';

import Carousel from '@/components/CarouselDefault';
import ServiceList from '@/components/ServiceList';
import ProductSlider from '@/components/ProductSlider';
import ProductList from '@/components/ProductList';
import PromotionalBanner from '@/components/PromotionalBanner';
import PromotionalBanner2 from '@/components/PromotionalBanner2';
import ModalNewsletter from '@/components/ModalNewsletter';
import { useHomeContext } from '@/contexts/HomeContext';

const HomeIndex = () => {
	const { home, loadingBanners, loadingProducts } = useHomeContext();

	const { products, banners } = home;

	const [openModalNewsletter, setOpenModalNewsletter] = useState(false);
	const handleCloseModalNewsLetter = () => setOpenModalNewsletter(false);
	return (
		<>
			<ModalNewsletter open={openModalNewsletter} onClose={handleCloseModalNewsLetter} />
			<Carousel loading={loadingBanners} />
			<ServiceList />
			<ProductSlider products={products} loading={loadingProducts} title="Promoção Verão 2022" />
			<ProductSlider products={products} loading={loadingProducts} title="Black Friday" />
			<PromotionalBanner src="/assets/images/banners/promo_01.jpg" />
			<ProductList xs={6} priority="component" products={products} loading={loadingProducts} title="Mais vendidos" maxItems={6} />
			<PromotionalBanner2 src="https://bazaar.ui-lib.com/assets/images/products/bg-gradient.png" />
			<PromotionalBanner src="/assets/images/banners/promo_02.jpeg" />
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
