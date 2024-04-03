import React, { useState } from 'react';

import Link from 'next/link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Button, useMediaQuery } from '@mui/material';
import * as MenuContext from '@/contexts/Header/HeaderContext';
import { useTheme } from '@mui/material/styles';
type MenuDefaultProps = {
	menu: MenuContext.Menu;
};

const MenuDefault = ({ menu }: MenuDefaultProps) => {
	// Estado para o controle do submenu aberto

	const theme = useTheme();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const [anchorEl, setAnchorEl] = useState(null);
	const [currentSubmenu, setCurrentSubmenu] = useState<MenuContext.SubItem[]>([
		{
			id: 1,
			itemName: 'Categorias',
			route: '/',
			subitem: null,
		},
	]);

	const handleClick = (event: any, item: any) => {
		setAnchorEl(event.currentTarget);
		setCurrentSubmenu(item.subitem);
	};

	const handleClose = () => {
		setAnchorEl(null);
		setCurrentSubmenu([]);
	};
	return (
		<>
			<List component="nav" sx={{ margin: 0, width: '100%', display: 'flex', flexDirection: isLargeScreen ? 'row' : 'column' }}>
				{menu.item.map((menuItem: any) => (
					<ListItem key={menuItem.id} disablePadding>
						<Button aria-controls="simple-menu" aria-haspopup="true" onClick={e => handleClick(e, menuItem)}>
							{menuItem.itemName}
						</Button>
					</ListItem>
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
		</>
	);
};

export default MenuDefault;
