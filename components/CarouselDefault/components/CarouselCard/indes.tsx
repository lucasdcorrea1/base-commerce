import React from 'react';
import { Box, Button, Container, Typography, useMediaQuery, useTheme } from '@mui/material';
import 'react-multi-carousel/lib/styles.css';
import { DescriptionCarousel, MuiContainer, MuiImage, MuiPaper, TitleCarousel } from './style';
import Image from 'next/image';

type CarouselCardProps = {
	title?: string;
	description?: string;
	imgUrl: string;
	imgBackground?: boolean;
	imgPosition?: 'start' | 'center' | 'end';
	textColor?: 'black' | 'white';
	buttonLink?: string;
	buttonText?: string;
};

const CarouselCard = ({ title, description, imgUrl, imgBackground, imgPosition, textColor, buttonLink, buttonText }: CarouselCardProps) => {
	const theme = useTheme();

	return (
		<MuiPaper
			sx={{
				backgroundImage: imgBackground ? `url(${imgUrl})` : undefined,
				backgroundSize: imgBackground ? 'cover' : undefined,
				backgroundPosition: imgBackground ? (imgPosition ? imgPosition : 'center') : undefined,
				backgroundRepeat: imgBackground ? 'no-repeat' : undefined,
				color: theme.palette.common.white,
				p: 4,
			}}
		>
			{title && <TitleCarousel color={textColor ? textColor : 'white'}>{title}</TitleCarousel>}
			{description && (
				<DescriptionCarousel theme={theme} color={textColor ? textColor : 'white'}>
					{description}
				</DescriptionCarousel>
			)}
			{buttonLink && buttonText && (
				<Button variant="contained" color="primary" href={buttonLink}>
					{buttonText}
				</Button>
			)}
			{!imgBackground && (
				<MuiContainer>
					<MuiImage src={imgUrl} alt="Imagem banner" layout="fill" objectFit="contain" />
				</MuiContainer>
			)}
		</MuiPaper>
	);
};

export default CarouselCard;
