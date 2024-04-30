import React, { useState } from 'react';
import { useTheme, useMediaQuery, Box, TextField, IconButton } from '@mui/material';
import {
	TitleFilter,
	MuiContainerBody,
	MuiAccordion,
	MuiAccordionSummary,
	MuiAccordionDetails,
	MuiIconButton,
	MuiTypography,
	MuiBoxClose,
} from './style';
import { ArrowForwardIos, Close } from '@mui/icons-material';

type ProductFilterProps = {
	onClose: () => void;
};
const ProductFilter = ({ onClose }: ProductFilterProps) => {
	const theme = useTheme();
	// const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	// const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	// let skeletonsToRender = 4; // Padrão para desktop
	// if (isMobile) {
	// 	skeletonsToRender = 1; // Apenas 1 para mobile
	// } else if (isTablet) {
	// 	skeletonsToRender = 3; // 3 para tablet
	// }

	const [expanded, setExpanded] = useState<string | false>(false);

	const handleChange = (item: any) => (event: React.ChangeEvent<{}>, isExpanded: boolean) => {
		if (item.subitems && item.subitems.length > 0) {
			setExpanded(isExpanded ? item.name : false);
		} else {
			console.log('handleFilter');
		}
	};

	const category = [
		{
			id: 1,
			name: 'Masculino',
			subitems: [],
		},
		{
			id: 2,
			name: 'Feminino',
			subitems: [],
		},
		{
			id: 3,
			name: 'Infantil',
			subitems: [
				{
					id: 1,
					name: 'Nike',
				},
				{
					id: 2,
					name: 'Adidas',
				},
				{
					id: 3,
					name: 'Asics',
				},
			],
		},
		{
			id: 4,
			name: 'Unissex',
			subitems: [
				{
					id: 1,
					name: 'Nike',
				},
				{
					id: 2,
					name: 'Adidas',
				},
				{
					id: 3,
					name: 'Asics',
				},
			],
		},
	];

	const colors = [
		{ name: 'Red', hex: '#FF0000' },
		{ name: 'Blue', hex: '#0000FF' },
		{ name: 'Green', hex: '#008000' },
		{ name: 'Yellow', hex: '#FFFF00' },
		{ name: 'Orange', hex: '#FFA500' },
	];

	const isFinalItem = (item: any) => item.subitems.length > 0;

	const handleColorChange = (color: string) => {
		console.log('change');
	};

	const handleCLose = () => onClose();

	return (
		<MuiContainerBody>
			{!isLargeScreen && (
				<MuiBoxClose>
					<IconButton onClick={handleCLose}>
						<Close />
					</IconButton>
				</MuiBoxClose>
			)}
			<TitleFilter>Categorias</TitleFilter>

			{category.map(item => (
				<MuiAccordion elevation={0} key={item.id} expanded={expanded === item.name} onChange={handleChange(item)} disableGutters>
					<MuiAccordionSummary
						expandIcon={isFinalItem(item) ? <ArrowForwardIos sx={{ fontSize: '0.9rem' }} /> : null}
						aria-controls={`panel-${item.id}-content`}
						id={`panel-${item.id}-header`}
					>
						{item.name}
					</MuiAccordionSummary>
					{item.subitems.length > 0 &&
						item.subitems.map(subitem => <MuiAccordionDetails key={subitem.id}>{subitem.name}</MuiAccordionDetails>)}
				</MuiAccordion>
			))}

			<TitleFilter>Preço</TitleFilter>
			<Box display="flex" alignItems="center" gap={1}>
				<TextField placeholder="0" size="small" type="number" />
				<MuiTypography>-</MuiTypography>
				<TextField placeholder="250" size="small" type="number" />
			</Box>

			<TitleFilter>Cores</TitleFilter>
			<Box display="flex">
				{colors.map(color => (
					<MuiIconButton
						key={color.name}
						onClick={() => handleColorChange(color.name)}
						style={{
							backgroundColor: color.hex,
						}}
					/>
				))}
			</Box>
		</MuiContainerBody>
	);
};

export default ProductFilter;
