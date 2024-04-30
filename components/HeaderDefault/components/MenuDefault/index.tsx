import React, { useState } from 'react';

import { useMediaQuery } from '@mui/material';

import { useTheme } from '@mui/material/styles';
import { MuiButton, MuiList, MuiListItem, MuiMenu, MuiMenuItem, MuiPaper, NextLink } from './style';
import { useRouter } from 'next/router';
import { KeyboardArrowRight } from '@mui/icons-material';
import { Item, Menu, SubItem } from '@/models/HeaderInterface';

type MenuDefaultProps = {
	menu: Menu;
};

const MenuDefault = ({ menu }: MenuDefaultProps) => {
	const theme = useTheme();
	const router = useRouter();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const [submenuItemPosition, setSubmenuItemPosition] = useState<{ left: number; top: number } | null>(null);

	const [currentSubmenu, setCurrentSubmenu] = useState<SubItem[]>([]);
	const [currentSubmenuSubItem, setCurrentSubmenuSubItem] = useState<SubItem | null>(null);

	const handleClick = (event: any, item: Item) => {
		if (!item.subitem) {
			router.push(item.route);
			return;
		}
		setAnchorEl(event.currentTarget);
		setCurrentSubmenu(item.subitem || []);
	};

	const handleClickSubMenu = (event: React.MouseEvent<HTMLDivElement>, item: SubItem) => {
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
				{menu.item.map((menuItem: Item) => (
					<MuiListItem onClick={e => handleClick(e, menuItem)} key={menuItem.id} disablePadding>
						<MuiButton aria-controls="simple-menu" aria-haspopup="true">
							{menuItem.itemName}
						</MuiButton>
					</MuiListItem>
				))}
			</MuiList>
			<MuiMenu id="simple-menu" anchorEl={anchorEl} keepMounted open={Boolean(anchorEl)}>
				{currentSubmenu.map((subItem: SubItem) => (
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
					{currentSubmenuSubItem.subitem?.map((subItem: SubItem) => (
						<NextLink key={subItem.id} href={subItem.route} passHref>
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
