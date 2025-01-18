import { styled } from '@mui/material/styles';
import { keyframes, css } from '@emotion/react';
import { Box } from '@mui/material';

const createMarqueeAnimation = () => keyframes`
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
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

	${({ duration }) => css`
		animation: ${createMarqueeAnimation()} ${duration}s linear infinite;
	`}
`;

export const ScrollingItem = styled('div')`
	display: inline-block;
	margin-right: 40px;
	font-size: 20px;
	text-transform: uppercase;
	text-align: center;
	box-sizing: border-box;
`;
