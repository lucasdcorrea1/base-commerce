import React, { useState } from 'react';

import { useMediaQuery } from '@mui/material';

import * as MenuContext from '@/contexts/Header/HeaderContext';
import { useTheme } from '@mui/material/styles';
import { MuiButton, MuiList, MuiListItem, MuiMenu, MuiMenuItem, MuiPaper, NextLink } from './style';
import { useRouter } from 'next/router';
import { KeyboardArrowRight } from '@mui/icons-material';

type MenuDefaultProps = {
	menu: MenuContext.Menu;
};

const MenuDefault = ({ menu }: MenuDefaultProps) => {
	const theme = useTheme();
	const router = useRouter();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const [submenuItemPosition, setSubmenuItemPosition] = useState<{ left: number; top: number } | null>(null);

	const [currentSubmenu, setCurrentSubmenu] = useState<MenuContext.SubItem[]>([]);
	const [currentSubmenuSubItem, setCurrentSubmenuSubItem] = useState<MenuContext.SubItem | null>(null);

	const handleClick = (event: React.MouseEvent<HTMLDivElement>, item: MenuContext.Item) => {
		if (!item.subitem) {
			router.push(item.route);
			return;
		}
		setAnchorEl(event.currentTarget);
		setCurrentSubmenu(item.subitem || []);
	};

	const handleClickSubMenu = (event: React.MouseEvent<HTMLDivElement>, item: MenuContext.SubItem) => {
		event.stopPropagation(); // Evita que o evento de clique se propague para os pais
		if (!item.subitem?.length && item.route) {
			router.push(item.route);
			return;
		}
		const rect = event.currentTarget.getBoundingClientRect();
		setSubmenuItemPosition({
			left: rect.right + 5, // Posiciona à direita do item
			top: rect.top + window.scrollY, // Alinha ao topo do item
		});
		setCurrentSubmenuSubItem(item);
	};

	return (
		<>
			<MuiList sx={{ margin: 0, width: '100%', display: 'flex', flexDirection: isLargeScreen ? 'row' : 'column' }}>
				{menu.item.map((menuItem: MenuContext.Item) => (
					<MuiListItem onClick={e => handleClick(e, menuItem)} key={menuItem.id} disablePadding>
						<MuiButton aria-controls="simple-menu" aria-haspopup="true">
							{menuItem.itemName}
						</MuiButton>
					</MuiListItem>
				))}
			</MuiList>
			<MuiMenu id="simple-menu" anchorEl={anchorEl} keepMounted open={Boolean(anchorEl)}>
				{currentSubmenu.map((subItem: MenuContext.SubItem) => (
					<MuiMenuItem key={subItem.id} onClick={(e: any) => handleClickSubMenu(e, subItem)}>
						<MuiButton>{subItem.itemName}</MuiButton>
						{subItem.subitem && subItem.subitem.length > 0 && <KeyboardArrowRight />}
					</MuiMenuItem>
				))}
			</MuiMenu>
			{currentSubmenuSubItem && submenuItemPosition && (
				<MuiPaper
					style={{ zIndex: 5000, position: 'absolute', left: `${submenuItemPosition.left}px`, top: `${submenuItemPosition.top}px` }}
				>
					{currentSubmenuSubItem.subitem?.map((subItem: MenuContext.SubItem) => (
						<NextLink href={subItem.route} passHref>
							{subItem.itemName}
						</NextLink>
					))}
					{/* Exibe os itens do submenu do submenu aqui, se necessário */}
				</MuiPaper>
			)}
		</>
	);
};

export default MenuDefault;
