import { Avatar, Badge, Button, Container, Grid, IconButton, Menu, MenuItem, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import Image from 'next/image';

export const MuiContainer = styled(Container)`
	height: 60px;
	align-items: center;
	display: flex;
`;

export const MuiGrid = styled(Grid)`
	& {
		display: flex;
		height: 60px;
		align-items: center;
	}
`;

export const MuiGridContainer = styled(Grid)`
	& {
		display: flex;
		height: 60px;
		align-items: center;
	}
`;

export const MuiButton = styled(IconButton)`
	& {
		align-items: center;
	}
`;

export const MuiButtonSearch = styled(Button)`
	& {
		color: #333;
		text-transform: none;
		align-items: center;
	}
`;

export const MuiBadge = styled(Badge)``;

export const MuiAvatar = styled(Avatar)`
	width: 30px;
	height: 30px;
`;
export const MuiMenuItem = styled(MenuItem)``;
export const MuiMenu = styled(Menu)``;
export const NextImage = styled(Image)``;
export const BoxTitle = styled(Box)`
	padding: 0 14px;
	& .MuiTypography-root {
		font-size: 14px;
		& span {
			font-weight: bold;
		}
	}
`;
