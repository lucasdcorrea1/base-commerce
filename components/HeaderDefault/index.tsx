import React, { useState } from 'react';
import { MuiBadge, MuiBox, MuiButton, MuiContainer } from './style';
import { Menu, PersonOutline, SearchOutlined } from '@mui/icons-material';
import Image from 'next/image';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import DrawerDefault from './components/Drawer';
import { useHeaderContext } from '@/contexts/Header/HeaderContext';

const Header = () => {
	const { headers } = useHeaderContext();
	const [drawer, setDrawer] = useState<boolean>(false);
	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => setDrawer(false);

	console.log({ headers });
	return (
		<>
			<DrawerDefault open={drawer} onClose={handleCloseDrawer}></DrawerDefault>
			<MuiContainer>
				<MuiBox justifyContent="space-between">
					<MuiBox justifyContent="start" width="100%">
						<MuiButton onClick={openDrawer}>
							<Menu fontSize="medium" />
						</MuiButton>
					</MuiBox>
					<MuiBox justifyContent="center">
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
			</MuiContainer>
		</>
	);
};

export default Header;
