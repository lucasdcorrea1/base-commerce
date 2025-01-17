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
	backgroundPositionX?: 'start' | 'center' | 'end';
	backgroundPositionY?: 'top' | 'center' | 'bottom';
	textColor?: 'black' | 'white';
	buttonLink?: string;
	buttonText?: string;
};

const CarouselCard = ({
	title,
	description,
	imgUrl,
	imgBackground,
	backgroundPositionX,
	backgroundPositionY,
	textColor,
	buttonLink,
	buttonText,
}: CarouselCardProps) => {
	const theme = useTheme();

	return (
		<MuiPaper
			sx={{
				backgroundImage: imgBackground ? `url(${imgUrl})` : undefined,
				backgroundSize: imgBackground ? 'cover' : undefined,
				backgroundRepeat: imgBackground ? 'no-repeat' : undefined,
				backgroundPositionX: imgBackground ? (backgroundPositionX ? backgroundPositionX : 'center') : undefined,
				backgroundPositionY: imgBackground ? (backgroundPositionY ? backgroundPositionY : 'center') : undefined,
				color: theme.palette.common.white,
				p: 4,
			}}
		>
			{title && (
				<TitleCarousel variant="h4" gutterBottom color={textColor ? textColor : 'white'}>
					{title}
				</TitleCarousel>
			)}
			{description && (
				<DescriptionCarousel variant="subtitle1" gutterBottom theme={theme} color={textColor ? textColor : 'white'}>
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
