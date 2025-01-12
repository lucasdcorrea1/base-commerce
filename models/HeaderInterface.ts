export interface Menu {
	id: number;
	item: Item[];
}

export interface Item {
	id: number;
	itemName: string;
	route: string;
	subitem: SubItem[] | null;
}

export interface SubItem {
	id: number;
	itemName: string;
	route: string;
	subitem: SubItem[] | null;
}

export interface Header {
	shopName: string;
	menu: Menu;
}

export interface MenuType {
	item: Item[];
}
