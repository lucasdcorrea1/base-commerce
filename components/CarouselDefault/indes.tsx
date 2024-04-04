import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import CarouselCard from './components/CarouselCard/indes';

const MyCarouselComponent = () => {
	const responsive = {
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 1,
			slidesToSlide: 1,
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 2,
			slidesToSlide: 2,
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 1,
			slidesToSlide: 1,
		},
	};

	return (
		<Carousel
			swipeable={true}
			draggable={true}
			showDots={true}
			responsive={responsive}
			ssr={true}
			infinite={true}
			autoPlay={false}
			// autoPlay={this.props.deviceType !== "mobile" ? true : false}
			autoPlaySpeed={5000}
			keyBoardControl={true}
			transitionDuration={1500}
			// containerClass="carousel-container"
			removeArrowOnDeviceType={['tablet', 'mobile']}
			// deviceType={this.props.deviceType}
			// dotListClass="custom-dot-list-style"
			// itemClass="carousel-item-padding-40-px"
		>
			<CarouselCard
				title="Coleção Nike"
				description="Frete grátis para compras acima de R$399,90"
				textColor="black"
				imgUrl="/assets/images/products/nike-black.png"
				buttonLink="#"
				buttonText="Comprar agora"
			/>
			<CarouselCard
				title="Coleção Nike"
				description="Frete grátis para compras acima de R$399,90"
				textColor="black"
				imgUrl="/assets/images/products/nike-black.png"
			/>
			<CarouselCard textColor="black" imgUrl="/assets/images/products/furniture-1.jpg" imgBackground={true} />
		</Carousel>
	);
};

export default MyCarouselComponent;
