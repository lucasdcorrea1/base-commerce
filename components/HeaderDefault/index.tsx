import React, { useEffect, useState } from 'react';
import { MuiBadge, MuiButton, MuiContainer, MuiGrid } from './style';
import { Menu, PersonOutline, SearchOutlined } from '@mui/icons-material';
import Image from 'next/image';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import DrawerDefault from './components/DrawerDefault';
import { useHeaderContext } from '@/contexts/Header/HeaderContext';
import MenuDefault from './components/MenuDefault';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';
import DrawerCarts from './components/DrawerCart';
import ModalLogin from './components/ModalLogin';

const Header = () => {
	const { headers } = useHeaderContext();
	const [drawer, setDrawer] = useState<boolean>(false);

	const [loginModal, setLoginModal] = useState<boolean>(false);
	const [drawerCart, setDrawerCart] = useState<boolean>(false);

	const theme = useTheme();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => {
		setDrawer(false);
	};

	const openDrawerCart = () => {
		!drawerCart && setDrawerCart(true);
	};
	const handleCloseDrawerCart = () => {
		setDrawerCart(false);
	};

	const openLoginModal = () => {
		setLoginModal(true);
	};
	const handleCloseModalLogin = () => {
		setLoginModal(false);
	};

	return (
		<>
			<DrawerCarts open={drawerCart} onClose={handleCloseDrawerCart} />
			<ModalLogin open={loginModal} onClose={handleCloseModalLogin} />
			<MuiContainer fixed>
				{isLargeScreen ? (
					<MuiGrid container>
						<MuiGrid item xs={1}>
							<Image alt="banner" height={60} width={60} src="https://bazaar.ui-lib.com/assets/images/bazaar-black-sm.svg" />
						</MuiGrid>
						<MuiGrid item xs={6} justifyContent="start">
							<MenuDefault menu={headers.menu} />
						</MuiGrid>
						<MuiGrid item xs={5} justifyContent="end">
							<MuiButton onClick={openLoginModal}>
								<PersonOutline fontSize="medium" />
							</MuiButton>
							<MuiButton onClick={openDrawerCart}>
								<MuiBadge badgeContent={4} color="primary">
									<ShoppingBagOutlinedIcon fontSize="medium" />
								</MuiBadge>
							</MuiButton>
						</MuiGrid>
					</MuiGrid>
				) : (
					<MuiGrid container>
						<MuiGrid item xs={5}>
							<MuiButton onClick={openDrawer}>
								<Menu fontSize="medium" />
							</MuiButton>
							<DrawerDefault open={drawer} onClose={handleCloseDrawer} menu={headers.menu} />
						</MuiGrid>
						<MuiGrid item xs={2} justifyContent="center">
							<Image alt="banner" height={60} width={60} src="https://bazaar.ui-lib.com/assets/images/bazaar-black-sm.svg" />
						</MuiGrid>
						<MuiGrid item xs={5} justifyContent="end">
							<MuiButton>
								<SearchOutlined fontSize="medium" />
							</MuiButton>
							<MuiButton onClick={openLoginModal}>
								<PersonOutline fontSize="medium" />
							</MuiButton>
							<MuiButton onClick={openDrawerCart}>
								<MuiBadge badgeContent={4} color="primary">
									<ShoppingBagOutlinedIcon fontSize="medium" />
								</MuiBadge>
							</MuiButton>
						</MuiGrid>
					</MuiGrid>
				)}
			</MuiContainer>
		</>
	);
};

export default Header;
