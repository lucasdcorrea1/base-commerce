import { Typography } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

export const loadingDotsA = keyframes`
  0% {
    transform: none;
  }
  25% {
    transform: translateX(2vw);
  }
  50% {
    transform: none;
  }
  75% {
    transform: translateY(2vw);
  }
  100% {
    transform: none;
  }
`;

export const loadingDotsB = keyframes`
  0% {
    transform: none;
  }
  25% {
    transform: translateX(-2vw);
  }
  50% {
    transform: none;
  }
  75% {
    transform: translateY(-2vw);
  }
  100% {
    transform: none;
  }
`;
export const LoaderDiv = styled(`div`)`
	position: fixed;
	top: 0;
	left: 0;
	/* background-color: #333; */
	height: 100vh;
	width: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
`;

export const Loader = styled(`span`)`
	position: relative;
	width: 10vw;
	height: 5vw;
	display: flex;
	align-items: center;
	justify-content: center;
	& span {
		position: absolute;
		height: 0.6vw;
		width: 0.6vw;
		border-radius: 50%;
		background-color: rgb(33, 33, 33);
		&:nth-child(1) {
			animation: ${loadingDotsA} 0.5s infinite linear;
		}
		&:nth-child(2) {
			animation: ${loadingDotsB} 0.5s infinite linear;
		}
	}
`;

export const MuiTypography = styled(Typography)`
	color: rgb(33, 33, 33);
	font-size: 1vw;
	font-weight: thin;
`;
