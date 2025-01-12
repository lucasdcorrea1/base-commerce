// MenuDefault.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { KeyboardArrowRight } from '@mui/icons-material';

import { MenuType, Item, SubItem } from '@/models/HeaderInterface';
import { MuiButton, MuiList, MuiListItem, MuiMenu, MuiMenuItem } from './style';

type MenuDefaultProps = {
	menu: MenuType;
};

const MenuDefault: React.FC<MenuDefaultProps> = ({ menu }) => {
	const router = useRouter();

	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [currentSubmenu, setCurrentSubmenu] = useState<SubItem[]>([]);

	const [submenuAnchorEl, setSubmenuAnchorEl] = useState<HTMLElement | null>(null);
	const [currentSubmenuSubItem, setCurrentSubmenuSubItem] = useState<SubItem | null>(null);

	const handleOpenMenu = (event: React.MouseEvent<HTMLElement>, item: Item) => {
		if (!item.subitem || item.subitem.length === 0) {
			if (item.route) {
				router.push(item.route);
			}
			return;
		}

		setAnchorEl(event.currentTarget);
		setCurrentSubmenu(item.subitem);
	};

	const handleCloseMenu = () => {
		setAnchorEl(null);
		setSubmenuAnchorEl(null);
		setCurrentSubmenuSubItem(null);
	};

	const handleOpenSubMenu = (event: React.MouseEvent<HTMLElement>, sub: SubItem) => {
		if (!sub.subitem || sub.subitem.length === 0) {
			if (sub.route) {
				router.push(sub.route);
				handleCloseMenu();
			}
			return;
		}

		setSubmenuAnchorEl(event.currentTarget);
		setCurrentSubmenuSubItem(sub);
	};

	const handleCloseSubMenu = () => {
		setSubmenuAnchorEl(null);
		setCurrentSubmenuSubItem(null);
	};

	return (
		<>
			<MuiList>
				{menu.item.map((menuItem: Item) => (
					<MuiListItem key={menuItem.id} disablePadding>
						<MuiButton onClick={e => handleOpenMenu(e, menuItem)} aria-controls="simple-menu" aria-haspopup="true">
							{menuItem.itemName}
							{menuItem.subitem && menuItem.subitem.length > 0 && <KeyboardArrowRight fontSize="small" />}
						</MuiButton>
					</MuiListItem>
				))}
			</MuiList>

			<MuiMenu
				id="simple-menu"
				anchorEl={anchorEl}
				open={Boolean(anchorEl)}
				onClose={handleCloseMenu}
				keepMounted
				anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
				transformOrigin={{ vertical: 'top', horizontal: 'left' }}
			>
				{currentSubmenu.map((sub: SubItem) => (
					<MuiMenuItem key={sub.id} onClick={e => handleOpenSubMenu(e, sub)}>
						{sub.itemName}
						{sub.subitem && sub.subitem.length > 0 && <KeyboardArrowRight fontSize="small" />}
					</MuiMenuItem>
				))}
			</MuiMenu>

			<MuiMenu
				id="sub-submenu"
				anchorEl={submenuAnchorEl}
				open={Boolean(submenuAnchorEl)}
				onClose={handleCloseSubMenu}
				keepMounted
				anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
				transformOrigin={{ vertical: 'top', horizontal: 'left' }}
			>
				{currentSubmenuSubItem?.subitem?.map(subSub => (
					<MuiMenuItem
						key={subSub.id}
						onClick={() => {
							if (subSub.route) {
								router.push(subSub.route);
							}
							handleCloseSubMenu();
							handleCloseMenu();
						}}
					>
						{subSub.itemName}
					</MuiMenuItem>
				))}
			</MuiMenu>
		</>
	);
};

export default MenuDefault;
