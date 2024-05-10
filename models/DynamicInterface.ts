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
