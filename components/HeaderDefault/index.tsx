import React, { useEffect, useState } from 'react';
import { MuiBadge, MuiButton, MuiContainer, MuiGrid, MuiGridContainer } from './style';
import { Menu, PersonOutline, SearchOutlined } from '@mui/icons-material';
import Image from 'next/image';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import DrawerDefault from './components/DrawerDefault';
import { useHeaderContext } from '@/contexts/HeaderContext';
import MenuDefault from './components/MenuDefault';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';
import DrawerCart from './components/DrawerCart';
import ModalLogin from './components/ModalLogin';
import DrawerSearch from './components/DrawerSearch';
import { useHomeContext } from '@/contexts/HomeContext';
import { useCartContext } from '@/contexts/CartContext';

const Header = () => {
	const { headers } = useHeaderContext();
	const { cartItems } = useCartContext();
	const { home } = useHomeContext();
	const { menu } = home;

	// Menu Pesquisa
	const [drawerSearch, setDrawerSearch] = useState<boolean>(false);
	const openDrawerSearch = () => setDrawerSearch(true);
	const handleCloseDrawerSearch = () => {
		setDrawerSearch(false);
	};

	const theme = useTheme();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	// Menu Hamburguer
	const [drawer, setDrawer] = useState<boolean>(false);
	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => {
		setDrawer(false);
	};

	// Menu Carrinho
	const [drawerCart, setDrawerCart] = useState<boolean>(false);
	const openDrawerCart = () => {
		!drawerCart && setDrawerCart(true);
	};
	const handleCloseDrawerCart = () => {
		setDrawerCart(false);
	};

	// Modal Login
	const [loginModal, setLoginModal] = useState<boolean>(false);
	const openLoginModal = () => {
		setLoginModal(true);
	};
	const handleCloseModalLogin = () => {
		setLoginModal(false);
	};

	return (
		<>
			<DrawerCart open={drawerCart} onClose={handleCloseDrawerCart} />
			<ModalLogin open={loginModal} onClose={handleCloseModalLogin} />
			<DrawerSearch open={drawerSearch} onClose={handleCloseDrawerSearch} />
			<MuiContainer fixed>
				{isLargeScreen ? (
					<MuiGridContainer container>
						<MuiGrid item xs={1}>
							<Image alt="banner" height={60} width={60} src="https://bazaar.ui-lib.com/assets/images/bazaar-black-sm.svg" />
						</MuiGrid>
						<MuiGrid item xs={6} justifyContent="start">
							<MenuDefault menu={menu} />
						</MuiGrid>
						<MuiGrid item xs={5} justifyContent="end">
							<MuiButton onClick={openLoginModal}>
								<PersonOutline fontSize="medium" />
							</MuiButton>
							<MuiButton onClick={openDrawerCart}>
								<MuiBadge badgeContent={cartItems.length} color="primary">
									<ShoppingBagOutlinedIcon fontSize="medium" />
								</MuiBadge>
							</MuiButton>
						</MuiGrid>
					</MuiGridContainer>
				) : (
					<MuiGridContainer container>
						<MuiGrid item xs={5}>
							<MuiButton onClick={openDrawer}>
								<Menu fontSize="medium" />
							</MuiButton>
							<DrawerDefault open={drawer} onClose={handleCloseDrawer} menu={menu} />
						</MuiGrid>
						<MuiGrid item xs={2} justifyContent="center">
							<Image alt="banner" height={60} width={60} src="https://bazaar.ui-lib.com/assets/images/bazaar-black-sm.svg" />
						</MuiGrid>
						<MuiGrid item xs={5} justifyContent="end">
							<MuiButton onClick={openDrawerSearch}>
								<SearchOutlined fontSize="medium" />
							</MuiButton>
							<MuiButton onClick={openLoginModal}>
								<PersonOutline fontSize="medium" />
							</MuiButton>
							<MuiButton onClick={openDrawerCart}>
								<MuiBadge badgeContent={cartItems.length} color="primary">
									<ShoppingBagOutlinedIcon fontSize="medium" />
								</MuiBadge>
							</MuiButton>
						</MuiGrid>
					</MuiGridContainer>
				)}
			</MuiContainer>
		</>
	);
};

export default Header;
