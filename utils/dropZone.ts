export const SIDEBAR_ITEM = 'sidebarItem';
export const ROW = 'row';
export const COLUMN = 'column';
export const COMPONENT = 'component';

export const handleAddColumDataToRow = (layout: any) => {
	const layoutCopy = [...layout];
	const COLUMN_STRUCTURE = {
		type: 'MuiGrid',
		id: Math.floor(Math.random() * 9000) + 1000,
		children: [],
	};

	return layoutCopy.map(row => {
		if (!row.children.length) {
			row.children = [COLUMN_STRUCTURE];
		}
		return row;
	});
};

export const handleMoveToDifferentParent = (layout: any, splitDropZonePath: any, splitItemPath: any, item: any) => {
	let newLayoutStructure;

	const COLUMN_STRUCTURE = {
		type: 'MuiGrid',
		id: Math.floor(Math.random() * 9000) + 1000,
		children: [item],
	};

	const ROW_STRUCTURE = {
		type: ROW,
		id: Math.floor(Math.random() * 9000) + 1000,
	};

	switch (splitDropZonePath.length) {
		case 1: {
			// moving column outside into new row made on the fly
			if (item.type === COLUMN) {
				newLayoutStructure = {
					...ROW_STRUCTURE,
					children: [item],
				};
			} else {
				// moving component outside into new row made on the fly
				newLayoutStructure = {
					...ROW_STRUCTURE,
					children: [COLUMN_STRUCTURE],
				};
			}
			break;
		}
		case 2: {
			// moving component outside into a row which creates column
			if (item.type === COMPONENT) {
				newLayoutStructure = COLUMN_STRUCTURE;
			} else {
				// moving column into existing row
				newLayoutStructure = item;
			}

			break;
		}
		default: {
			newLayoutStructure = item;
		}
	}

	let updatedLayout = layout;
	updatedLayout = removeChildFromChildren(updatedLayout, splitItemPath);
	updatedLayout = handleAddColumDataToRow(updatedLayout);
	updatedLayout = addChildToChildren(updatedLayout, splitDropZonePath, newLayoutStructure);

	return updatedLayout;
};

const addChildToChildren = (children: any, splitDropZonePath: any, item: any) => {
	if (splitDropZonePath.length === 1) {
		const dropZoneIndex = Number(splitDropZonePath[0]);
		return insert(children, dropZoneIndex, item);
	}

	const updatedChildren = [...children];

	const curIndex = Number(splitDropZonePath.slice(0, 1));

	// Update the specific node's children
	const splitItemChildrenPath = splitDropZonePath.slice(1);
	const nodeChildren = updatedChildren[curIndex];

	updatedChildren[curIndex] = {
		...nodeChildren,
		children: addChildToChildren(nodeChildren.children, splitItemChildrenPath, item),
	};

	return updatedChildren;
};

const remove = (arr: any, index: any) => [
	// part of the array before the specified index
	...arr.slice(0, index),
	// part of the array after the specified index
	...arr.slice(index + 1),
];

const insert = (arr: any, index: any, newItem: any) => [
	// part of the array before the specified index
	...arr.slice(0, index),
	// inserted item
	newItem,
	// part of the array after the specified index
	...arr.slice(index),
];

const removeChildFromChildren = (children: any, splitItemPath: any) => {
	if (splitItemPath.length === 1) {
		const itemIndex = Number(splitItemPath[0]);
		return remove(children, itemIndex);
	}

	const updatedChildren = [...children];

	const curIndex = Number(splitItemPath.slice(0, 1));

	// Update the specific node's children
	const splitItemChildrenPath = splitItemPath.slice(1);
	const nodeChildren = updatedChildren[curIndex];
	updatedChildren[curIndex] = {
		...nodeChildren,
		children: removeChildFromChildren(nodeChildren.children, splitItemChildrenPath),
	};

	return updatedChildren;
};

export const handleMoveSidebarComponentIntoParent = (layout: any, splitDropZonePath: any, item: any) => {
	let newLayoutStructure = item;

	if (item.type !== 'MuiTypography') {
		newLayoutStructure.children = [];
	}

	// if (splitDropZonePath.length === 1 && item.type === 'MuiGrid') {

	// }

	// console.log(splitDropZonePath);
	// switch (splitDropZonePath.length) {
	// 	case 1: {
	// 		newLayoutStructure = {
	// 			type: ROW,
	// 			id: Math.random().toString(36).substring(7),
	// 			children: [{ type: COLUMN, id: Math.random().toString(36).substring(7), children: [item] }],
	// 		};
	// 		break;
	// 	}
	// 	case 2: {
	// 		newLayoutStructure = {
	// 			type: COLUMN,
	// 			id: Math.random().toString(36).substring(7),
	// 			children: [item],
	// 		};
	// 		break;
	// 	}
	// 	default: {
	// 	}
	// }

	// newLayoutStructure = item;

	return addChildToChildren(layout, splitDropZonePath, item);
};

export const handleRemoveItemFromLayout = (layout: any, splitItemPath: any) => {
	return removeChildFromChildren(layout, splitItemPath);
};
