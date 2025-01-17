import React from 'react';
import { LoaderScreen, LoaderScreenDiv, MuiTypography } from './style';

const LoadingScreen: React.FC = () => {
	return (
		<LoaderScreenDiv>
			<LoaderScreen>
				<span></span>
				<span></span>
			</LoaderScreen>
			<MuiTypography>Carregando</MuiTypography>
		</LoaderScreenDiv>
	);
};

export default LoadingScreen;
