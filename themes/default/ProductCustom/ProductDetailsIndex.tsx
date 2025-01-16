import React from 'react';
import { Box, Grid, Tab, Tabs, Typography, TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

import MuiContainer from '@/components/shared/MuiContainer';
import { useProductContext } from '@/contexts/ProductContext';

const ColorButton = styled(Box)<{ bgcolor: string; selected: boolean }>`
	width: 40px;
	height: 40px;
	border-radius: 50%;
	cursor: pointer;
	background-color: ${({ bgcolor }) => bgcolor};
	border: ${({ selected }) => (selected ? '3px solid #000' : '1px solid #ccc')};
	transition: border 0.3s ease;

	&:hover {
		border-color: #000;
	}
`;

const LabelPreview = styled(Box)<{ bgcolor: string; width: number; height: number }>`
	background-color: ${({ bgcolor }) => bgcolor};
	width: ${({ width }) => `${width}px`};
	height: ${({ height }) => `${height}px`};
	border-radius: 8px;
	margin: 20px;
	display: flex;
	align-items: center;
	justify-content: center;
	color: white;
	box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
	position: relative;
`;

const DynamicText = styled('div')<{ fontSize: number }>`
	width: 100%;
	text-align: center;
	font-size: ${({ fontSize }) => fontSize}px;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`;

const ProductCustomIndex = () => {
	const { products } = useProductContext();
	const product = products[0];

	const [selectedColor, setSelectedColor] = React.useState<string>('#FF5733');
	const [firstText, setFirstText] = React.useState<string>('Título');
	const [secondText, setSecondText] = React.useState<string>('Subtítulo');

	const colors = ['#FF5733', '#33FF57', '#3357FF', '#FF33A1', '#FF8633', '#8D33FF', '#33FFF1', '#FFBD33', '#33FF93', '#FF3333'];

	const handleColorClick = (color: string) => {
		setSelectedColor(color);
	};

	const labelSizes = [
		{ label: '1:6', width: 100, height: 50 },
		{ label: '1:3', width: 150, height: 100 },
		{ label: '1:1', width: 200, height: 200 },
		{ label: '3:2', width: 200, height: 150 },
	];

	const [tab, setTab] = React.useState(0);

	const handleChangeTab = (event: React.SyntheticEvent, newValue: number) => {
		setTab(newValue);
	};

	function CustomTabPanel(props: any) {
		const { children, value, index, ...other } = props;

		return (
			<div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
				{value === index && (
					<Box sx={{ p: 3 }}>
						<Typography>{children}</Typography>
					</Box>
				)}
			</div>
		);
	}

	const calculateFontSize = (text: string, width: number, maxFontSize: number) => {
		const length = text.length;

		// Ajuste na fórmula para evitar valores de fonte extremos
		const baseSize = Math.min(maxFontSize, width / (length / 2)); // Divida por 2 para suavizar a redução

		return Math.max(baseSize, 8); // Tamanho mínimo de fonte ajustado para 12px
	};

	const handleFirstTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		console.log('First Text Change:', e.target.value); // Debugging log
		setFirstText(e.target.value);
	};

	const handleSecondTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		console.log('Second Text Change:', e.target.value); // Debugging log
		setSecondText(e.target.value);
	};
	return (
		<MuiContainer>
			<Grid container spacing={2}>
				<Grid item xs={12}>
					<Box display="flex" justifyContent="center" flexWrap="wrap">
						{labelSizes.map(size => (
							<LabelPreview key={size.label} bgcolor={selectedColor} width={size.width} height={size.height}>
								<Box>
									<DynamicText fontSize={calculateFontSize(firstText, size.width - 24, 20)}>{firstText}</DynamicText>
									<DynamicText fontSize={calculateFontSize(secondText, size.width - 24, 16)}>{secondText}</DynamicText>
								</Box>
							</LabelPreview>
						))}
					</Box>
				</Grid>
				<Grid item xs={12}>
					<Box>
						<Tabs
							value={tab}
							onChange={handleChangeTab}
							textColor="secondary"
							indicatorColor="secondary"
							aria-label="secondary tabs example"
						>
							<Tab label="Cores" />
							<Tab label="Textos" />
							<Tab label="Imagens" />
							<Tab label="Quantidade" />
						</Tabs>
						<Box display={tab === 0 ? 'block' : 'none'} p={3}>
							<Typography>Selecione a Cor</Typography>
							<Box display="flex" justifyContent="space-between" flexWrap="wrap">
								{colors.map(color => (
									<ColorButton key={color} bgcolor={color} selected={selectedColor === color} onClick={() => handleColorClick(color)} />
								))}
							</Box>
						</Box>
						<Box display={tab === 1 ? 'block' : 'none'} p={3}>
							<Typography>Personalizar Textos</Typography>
							<TextField value={firstText} onChange={handleFirstTextChange} fullWidth margin="normal" placeholder="Texto principal" />
							<TextField value={secondText} onChange={handleSecondTextChange} fullWidth margin="normal" placeholder="Texto secundário" />
						</Box>
						<Box display={tab === 2 ? 'block' : 'none'} p={3}>
							<Typography>Imagens</Typography>
							{/* <TextField value={firstText} onChange={handleFirstTextChange} fullWidth margin="normal" placeholder="Texto principal" />
							<TextField value={secondText} onChange={handleSecondTextChange} fullWidth margin="normal" placeholder="Texto secundário" /> */}
						</Box>
						<Box display={tab === 3 ? 'block' : 'none'} p={3}>
							<Typography>Personalizar Textos</Typography>
							{/* <TextField value={firstText} onChange={handleFirstTextChange} fullWidth margin="normal" placeholder="Texto principal" />
							<TextField value={secondText} onChange={handleSecondTextChange} fullWidth margin="normal" placeholder="Texto secundário" /> */}
						</Box>
					</Box>
				</Grid>
			</Grid>
		</MuiContainer>
	);
};

export default ProductCustomIndex;
