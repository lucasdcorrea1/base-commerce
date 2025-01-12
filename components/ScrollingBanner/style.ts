// style.ts

import { styled } from '@mui/material/styles';
import { keyframes } from '@emotion/react';
import { Box } from '@mui/material';

const marqueeAnimation = keyframes`
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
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

export const ScrollingContent = styled('div')`
	display: inline-block;
	white-space: nowrap;
	animation: ${marqueeAnimation} 30s linear infinite;
`;

export const ScrollingItem = styled('div')`
	display: inline-block;
	margin-right: 50%;
	font-size: 14px;
`;
