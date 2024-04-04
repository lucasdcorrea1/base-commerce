import React from 'react';
import MultiCarousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import CarouselCard from './components/CarouselCard';

const CarouselDefault = () => {
	const responsive = {
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 1,
			slidesToSlide: 1,
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 1,
			slidesToSlide: 1,
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 1,
			slidesToSlide: 1,
		},
	};

	return (
		<MultiCarousel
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
				imgUrl="/assets/images/banners/nike_01.jpeg"
				imgBackground={true}
				backgroundPositionX="start"
				backgroundPositionY="top"
			/>
			<CarouselCard
				imgUrl="/assets/images/banners/nike_02.2.jpeg"
				imgBackground={true}
				backgroundPositionX="start"
				backgroundPositionY="bottom"
			/>
			<CarouselCard
				textColor="black"
				imgUrl="/assets/images/banners/nike_03.jpeg"
				backgroundPositionX="start"
				backgroundPositionY="bottom"
				imgBackground={true}
			/>
		</MultiCarousel>
	);
};

export default CarouselDefault;
