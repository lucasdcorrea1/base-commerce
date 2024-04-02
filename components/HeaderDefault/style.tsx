import ProductList from '@/components/ProductList';
import { Badge, Box, Container, IconButton } from '@mui/material';
import styled from 'styled-components';

export const MuiContainer = styled(Container).attrs({ fixed: true })`
	height: 60px;
	align-items: center;
	display: flex;
`;

export const MuiBox = styled(Box).attrs({ display: 'flex' })`
	& {
		width: 100%;
		height: 60px;
		align-items: center;
	}
`;

export const MuiButton = styled(IconButton)`
	& {
		align-items: center;
	}
`;

export const MuiBadge = styled(Badge)``;
