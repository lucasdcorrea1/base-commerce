// style.ts
import { styled } from '@mui/material/styles';
import { keyframes, css } from '@emotion/react';
import { Box } from '@mui/material';

const createMarqueeAnimation = (bannerCount: number, factor: number) => keyframes`
  0% {
    transform: translateX(100%); 
  }
  100% {
    transform: translateX(-${bannerCount * factor * 100}%);
  }
`;

export const ScrollingBanner = styled(Box)(({ theme }) => ({
	position: 'relative',
	overflow: 'hidden',
	backgroundColor: theme.palette.secondary.main,
	color: theme.palette.primary.contrastText,
	fontSize: 20,
	padding: '8px 0',
	height: '110px',
	display: 'flex',
	alignItems: 'center',
}));

interface ScrollingContentProps {
	bannerCount: number;
	factor: number;
	duration: number;
}

export const ScrollingContent = styled('div')<ScrollingContentProps>`
	display: inline-block;
	white-space: nowrap;

	${({ bannerCount, factor, duration }) => css`
		animation: ${createMarqueeAnimation(bannerCount, factor)} ${duration}s linear infinite;
	`}
`;

export const ScrollingItem = styled('div')`
	display: inline-block;
	width: 100%;
	/* margin-right: 10%; */
	font-size: 20px;
	text-transform: uppercase;
	text-align: center;
	box-sizing: border-box;
`;
