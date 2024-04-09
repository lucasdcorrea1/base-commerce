import { Button, Drawer, List, ListItem, Menu, MenuItem, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';

export const MuiList = styled(List)`
	& {
		width: auto;
	}
`;
export const MuiListItem = styled(ListItem)``;

export const MuiButton = styled(Button)`
	text-transform: none;
	gap: 12px;
	color: black;
	margin: 0;
	padding: 0;
`;
export const MuiMenu = styled(Menu)``;
export const MuiMenuItem = styled(MenuItem)`
	height: 36px;
`;

export const MuiPaper = styled(Paper)`
	padding: 8px 0;
`;

export const NextLink = styled(Link)`
	display: flex;
	padding: 8px 16px;
	align-items: center;
	justify-content: space-between;
	text-decoration: none;
	font-size: 14px;
`;
