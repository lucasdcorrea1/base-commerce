import React, { useState } from 'react';
import { useTheme, useMediaQuery, Box, TextField, IconButton, Button, Typography } from '@mui/material';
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
import { useProductContext } from '@/contexts/ProductContext';
import { useGlobalContext } from '@/contexts/GlobalContext';

type ProductFilterProps = {
	onClose: () => void;
};

const ProductFilter = ({ onClose }: ProductFilterProps) => {
	const theme = useTheme();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));
	const { showAlert } = useGlobalContext();
	const { categories, fetchProducts } = useProductContext();

	const [expanded, setExpanded] = useState<string | false>(false);
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
	const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
	const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
	const [search, setSearch] = useState<string>('');

	const handleChange = (catName: string) => (event: React.ChangeEvent<{}>, isExpanded: boolean) => {
		setExpanded(isExpanded ? catName : false);
		setSelectedCategory(catName);
	};

	const handleClose = () => onClose();

	const colors = [
		{ name: 'Red', hex: '#FF0000' },
		{ name: 'Blue', hex: '#0000FF' },
		{ name: 'Green', hex: '#008000' },
		{ name: 'Yellow', hex: '#FFFF00' },
		{ name: 'Orange', hex: '#FFA500' },
	];

	const handleColorChange = (color: string) => {
		console.log('Cor selecionada: ', color);
	};

	const handleApplyFilters = async () => {
		await fetchProducts({
			categoryName: selectedCategory || undefined,
			minPrice,
			maxPrice,
			search,
			page: 1,
		})
			.then(() => {
				showAlert('Filtros aplicados com sucesso', 'success');
				handleClose();
			})
			.catch(() => {
				showAlert('Erro ao aplicar filtros', 'error');
			});
	};

	return (
		<MuiContainerBody>
			{!isLargeScreen && (
				<MuiBoxClose>
					<IconButton onClick={handleClose}>
						<Close />
					</IconButton>
				</MuiBoxClose>
			)}

			{/* <Box mb={2}>
				<Typography variant="subtitle1">Buscar</Typography>
				<TextField value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar..." size="small" />
			</Box> */}

			<TitleFilter>Categorias</TitleFilter>
			{categories.map(item => (
				<MuiAccordion elevation={0} key={item.name} expanded={expanded === item.name} onChange={handleChange(item.name)} disableGutters>
					<MuiAccordionSummary
						expandIcon={<ArrowForwardIos sx={{ fontSize: '0.9rem' }} />}
						aria-controls={`panel-${item.name}-content`}
						id={`panel-${item.name}-header`}
					>
						{item.name} ({item.productCount || 0})
					</MuiAccordionSummary>

					<MuiAccordionDetails>
						<Typography variant="body2">Nenhuma subcategoria (exemplo)</Typography>
					</MuiAccordionDetails>
				</MuiAccordion>
			))}

			<TitleFilter>Preço</TitleFilter>
			<Box display="flex" alignItems="center" gap={1} mb={2}>
				<TextField placeholder="0" size="small" type="number" value={minPrice || ''} onChange={e => setMinPrice(Number(e.target.value))} />
				<MuiTypography>-</MuiTypography>
				<TextField
					placeholder="250"
					size="small"
					type="number"
					value={maxPrice || ''}
					onChange={e => setMaxPrice(Number(e.target.value))}
				/>
			</Box>

			{/* <TitleFilter>Cores</TitleFilter>
			<Box display="flex" gap={1} mb={2}>
				{colors.map(color => (
					<MuiIconButton
						key={color.name}
						onClick={() => handleColorChange(color.name)}
						style={{
							backgroundColor: color.hex,
						}}
					/>
				))}
			</Box> */}

			<Box display="flex" justifyContent="space-between" gap={2}>
				<Button fullWidth variant="contained" color="primary" onClick={handleApplyFilters}>
					Aplicar Filtros
				</Button>
				<Button
					variant="text"
					color="error"
					onClick={() => {
						setSelectedCategory(null);
						setMinPrice(undefined);
						setMaxPrice(undefined);
						setSearch('');
						handleApplyFilters();
					}}
				>
					Limpar
				</Button>
			</Box>
		</MuiContainerBody>
	);
};

export default ProductFilter;
