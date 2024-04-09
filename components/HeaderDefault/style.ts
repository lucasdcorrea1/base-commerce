import { Badge, Container, Grid, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';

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

export const MuiBadge = styled(Badge)``;
