import React, { useState } from 'react';
import { MuiBadge, MuiBox, MuiButton, MuiContainer } from './style';
import { Menu, PersonOutline, SearchOutlined } from '@mui/icons-material';
import Image from 'next/image';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import DrawerDefault from './components/DrawerDefault';
import { useHeaderContext } from '@/contexts/Header/HeaderContext';
import MenuDefault from './components/MenuDefault';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';

const Header = () => {
	const { headers } = useHeaderContext();
	const [drawer, setDrawer] = useState<boolean>(false);

	const theme = useTheme();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => setDrawer(false);

	return (
		<>
			<MuiContainer>
				{isLargeScreen ? (
					<MuiBox justifyContent="start" width="100%">
						<MuiBox justifyContent="start" paddingRight="16px">
							<Image alt="banner" height={60} width={60} src="https://bazaar.ui-lib.com/assets/images/bazaar-black-sm.svg"></Image>
						</MuiBox>
						<MuiBox justifyContent="start" width="60%">
							<MenuDefault menu={headers.menu} />
						</MuiBox>
						<MuiBox justifyContent="end" width="20%">
							<MuiButton>
								<PersonOutline fontSize="medium" />
							</MuiButton>
							<MuiButton>
								<MuiBadge badgeContent={4} color="primary">
									<ShoppingBagOutlinedIcon fontSize="medium" />
								</MuiBadge>
							</MuiButton>
						</MuiBox>
					</MuiBox>
				) : (
					<MuiBox justifyContent="start" width="100%">
						<MuiBox justifyContent="start" width="100%">
							<MuiButton onClick={openDrawer}>
								<Menu fontSize="medium" />
							</MuiButton>
							<DrawerDefault menu={headers.menu} open={drawer} onClose={handleCloseDrawer}></DrawerDefault>
						</MuiBox>
						<MuiBox justifyContent="center" width="100%">
							<Image alt="banner" height={60} width={60} src="https://bazaar.ui-lib.com/assets/images/bazaar-black-sm.svg"></Image>
						</MuiBox>
						<MuiBox justifyContent="end" width="100%">
							<MuiButton>
								<SearchOutlined fontSize="medium" />
							</MuiButton>
							<MuiButton>
								<PersonOutline fontSize="medium" />
							</MuiButton>
							<MuiButton>
								<MuiBadge badgeContent={4} color="primary">
									<ShoppingBagOutlinedIcon fontSize="medium" />
								</MuiBadge>
							</MuiButton>
						</MuiBox>
					</MuiBox>
				)}
			</MuiContainer>
		</>
	);
};

export default Header;
