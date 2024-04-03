import { Badge, Box, Container, Grid, IconButton } from '@mui/material';
import styled from 'styled-components';

export const MuiContainer = styled(Container).attrs({ fixed: true })`
	height: 60px;
	align-items: center;
	display: flex;
`;



export const MuiGrid = styled(Grid).attrs({ display: 'flex' })`
	& {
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
