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

export const ScrollingBanner = styled(Box)`
	position: relative;
	overflow: hidden;
	background-color: #2b3445;
	color: white;
	padding: 8px 0;
	height: 40px;
	display: flex;
	align-items: center;
`;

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
	margin-right: 10%;
	font-size: 14px;
	text-align: center;
	box-sizing: border-box;
`;
