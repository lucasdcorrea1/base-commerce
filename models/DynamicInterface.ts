import { Grid, Typography } from '@mui/material';

export interface DynamicComponent {
	id: number;
	type: string;
	props: string;
	children?: DynamicComponent[] | string;
	container?: boolean;
	item?: boolean;
	spacing?: number;
	variant?: string;
}

export interface Component {
	id: number;
	type: string;
	children?: Component[] | string;
}

export interface DynamicComponentProps {
	xs?: number;
	sm?: number;
	md?: number;
	lg?: number;
	xl?: number;
	children?: DynamicComponent[] | string;
}

export const componentMap: { [key: string]: React.ComponentType<any> } = {
	MuiTypography: Typography,
	MuiGrid: Grid,
	// Add other component types here
};
