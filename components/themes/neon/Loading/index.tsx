import React from 'react';
import { Loader, LoaderDiv, MuiTypography } from './style';

const Loading: React.FC = () => {
	return (
		<LoaderDiv>
			<Loader>
				<span></span>
				<span></span>
			</Loader>
			<MuiTypography>Carregando</MuiTypography>
		</LoaderDiv>
	);
};

export default Loading;
