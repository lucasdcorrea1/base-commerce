import React, { useState } from 'react';

import { MuiAccordion, MuiAccordionSummary, MuiDrawer, MuiTypographyFinalItem } from './style';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import * as MenuContext from '@/contexts/Header/HeaderContext';

import Link from 'next/link';
import List from '@mui/material/List';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Typography } from '@mui/material';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import { useRouter } from 'next/router';

type DrawerDefaultProps = {
	open: boolean;
	menu: MenuContext.Menu;
	onClose: () => void;
};
const DrawerMenuItem = ({ item, level = 0 }: any) => {
	const router = useRouter();

	const [expanded, setExpanded] = useState<string | false>(false);

	const handleChange = (item: MenuContext.Item) => (event: React.SyntheticEvent, isExpanded: boolean) => {
		if (item.subitem?.length) setExpanded(isExpanded ? item.itemName : false);
	};

	const handleItemClick = (route: string) => {
		if (!item.subitem || item.subitem.length === 0) {
			router.push(route);
		}
	};

	const isFinalItem = !item.subitem || item.subitem.length === 0;

	return (
		<MuiAccordion expanded={expanded === item.itemName} onChange={handleChange(item)} disableGutters elevation={0}>
			<MuiAccordionSummary
				expandIcon={!isFinalItem ? <ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }} /> : null}
				onClick={() => isFinalItem && handleItemClick(item.route)}
				aria-controls="panel1d-content"
				id="panel1d-header"
			>
				<Typography>{item.itemName}</Typography>
			</MuiAccordionSummary>
			{!isFinalItem && (
				<MuiAccordionDetails sx={{ padding: '0 0 0 12px' }}>
					{item.subitem.map((subItem: any) => (
						<DrawerMenuItem item={subItem} key={subItem.id} level={level + 1} />
					))}
				</MuiAccordionDetails>
			)}
		</MuiAccordion>
	);
};

const DrawerDefault = ({ menu, open, onClose }: DrawerDefaultProps) => {
	const [anchorEl, setAnchorEl] = useState(null);
	const [currentSubmenu, setCurrentSubmenu] = useState<MenuContext.SubItem[]>([
		{
			id: 1,
			itemName: 'Categorias',
			route: '/',
			subitem: null,
		},
	]);

	const handleClose = () => {
		setAnchorEl(null);
		setCurrentSubmenu([]);
	};

	return (
		<MuiDrawer open={open} onClose={onClose} anchor="left">
			<List component="nav" sx={{ margin: 0, width: '240px', display: 'flex', flexDirection: 'column' }}>
				{menu.item.map(menuItem => (
					<DrawerMenuItem item={menuItem} key={menuItem.id} />
				))}
			</List>
			<Menu
				id="simple-menu"
				anchorEl={anchorEl}
				keepMounted
				open={Boolean(anchorEl)}
				onClose={handleClose}
				PaperProps={{
					style: {
						maxHeight: 48 * 4.5,
						width: '20ch',
					},
				}}
			>
				{currentSubmenu &&
					currentSubmenu.map((subItem: MenuContext.SubItem) => (
						<MenuItem key={subItem.id} onClick={handleClose}>
							<Link href={subItem.route} passHref>
								<p>{subItem.itemName}</p>
							</Link>
						</MenuItem>
					))}
			</Menu>
		</MuiDrawer>
	);
};

export default DrawerDefault;
