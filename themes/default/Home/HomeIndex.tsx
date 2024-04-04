import React from 'react';
import MyCarouselComponent from '@/components/CarouselDefault/indes';
import ServiceList from '@/components/ServiceListDefault/indes';

const HomeIndex = () => {
	return (
		<>
			<MyCarouselComponent />
			<ServiceList />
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
