import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid, Typography } from '@mui/material';
import { DndProvider, useDrag, useDrop } from 'react-dnd';

import { useDynamicContext } from '@/contexts/DynamicContext';

// a little function to help us with reordering the result
const reorder = (list: Iterable<unknown> | ArrayLike<unknown>, startIndex: number, endIndex: number) => {
	const result = Array.from(list);
	const [removed] = result.splice(startIndex, 1);
	result.splice(endIndex, 0, removed); // inserting task in new index

	return result;
};

const reorderChildren = (children: any, splitDropZonePath: any, splitItemPath: any) => {
	if (splitDropZonePath.length === 1) {
		const dropZoneIndex = Number(splitDropZonePath[0]);
		const itemIndex = Number(splitItemPath[0]);
		return reorder(children, itemIndex, dropZoneIndex);
	}

	const updatedChildren = [...children];

	const curIndex = Number(splitDropZonePath.slice(0, 1));

	// Update the specific node's children
	const splitDropZoneChildrenPath = splitDropZonePath.slice(1);
	const splitItemChildrenPath = splitItemPath.slice(1);
	const nodeChildren = updatedChildren[curIndex];
	updatedChildren[curIndex] = {
		...nodeChildren,
		children: reorderChildren(nodeChildren.children, splitDropZoneChildrenPath, splitItemChildrenPath),
	};

	return updatedChildren;
};

const handleMoveWithinParent = (layout: any, splitDropZonePath: any, splitItemPath: any) => {
	return reorderChildren(layout, splitDropZonePath, splitItemPath);
};

const initialData = {
	layout: [
		{
			type: ROW,
			id: 'row0',
			children: [
				{
					type: COLUMN,
					id: 'column0',
					children: [
						{
							type: COMPONENT,
							id: 'component0',
						},
						{
							type: COMPONENT,
							id: 'component1',
						},
					],
				},
				{
					type: COLUMN,
					id: 'column1',
					children: [
						{
							type: COMPONENT,
							id: 'component2',
						},
					],
				},
			],
		},
		{
			type: ROW,
			id: 'row1',
			children: [
				{
					type: COLUMN,
					id: 'column2',
					children: [
						{
							type: COMPONENT,
							id: 'component3',
						},
						{
							type: COMPONENT,
							id: 'component0',
						},
						{
							type: COMPONENT,
							id: 'component2',
						},
					],
				},
			],
		},
	],
	components: {
		component0: { id: 'component0', type: 'input', content: 'Some input' },
		component1: { id: 'component1', type: 'image', content: 'Some image' },
		component2: { id: 'component2', type: 'email', content: 'Some email' },
		component3: { id: 'component3', type: 'name', content: 'Some name' },
		component4: { id: 'component4', type: 'phone', content: 'Some phone' },
	},
};

const SIDEBAR_ITEMS = [
	{
		id: Math.random().toString(36).substring(7),
		type: SIDEBAR_ITEM,
		component: {
			type: 'input',
			content: 'Some input',
		},
	},
	{
		id: Math.random().toString(36).substring(7),
		type: SIDEBAR_ITEM,
		component: {
			type: 'name',
			content: 'Some name',
		},
	},
	{
		id: Math.random().toString(36).substring(7),
		type: SIDEBAR_ITEM,
		component: {
			type: 'email',
			content: 'Some email',
		},
	},
	{
		id: Math.random().toString(36).substring(7),
		type: SIDEBAR_ITEM,
		component: {
			type: 'phone',
			content: 'Some phone',
		},
	},
	{
		id: Math.random().toString(36).substring(7),
		type: SIDEBAR_ITEM,
		component: {
			type: 'image',
			content: 'Some image',
		},
	},
];

import DropZone from './DropZone';
import Row from './Row';
import TrashDropZone from './TrashDropZone';
import SideBarItem from './SideBarItem';
import {
	COLUMN,
	COMPONENT,
	ROW,
	SIDEBAR_ITEM,
	handleMoveSidebarComponentIntoParent,
	handleMoveToDifferentParent,
	handleRemoveItemFromLayout,
} from '@/utils/dropZone';

const DynamicIndex = () => {
	const initialLayout = initialData.layout;
	const initialComponents = initialData.components;
	const [layout, setLayout] = useState(initialLayout);
	const [components, setComponents] = useState(initialComponents);
	const { component, setComponent } = useDynamicContext();

	const handleDropToTrashBin = useCallback(
		(_dropZone: any, item: { path: string }) => {
			const splitItemPath = item.path.split('-');
			setLayout(handleRemoveItemFromLayout(layout, splitItemPath));
		},
		[layout]
	);

	const handleDrop = useCallback(
		(dropZone: { path: string }, item: { id: any; type: any; children: null; component: any; path: string }) => {
			console.log('dropZone', dropZone);
			console.log('item', item);

			const splitDropZonePath = dropZone.path.split('-');
			const pathToDropZone = splitDropZonePath.slice(0, -1).join('-');

			const newItem = { id: item.id, type: item.type, children: null };
			if (item.type === COLUMN) {
				newItem.children = item.children;
			}

			// sidebar into
			if (item.type === SIDEBAR_ITEM) {
				// 1. Move sidebar item into page
				const newComponent = {
					id: Math.random().toString(36).substring(7),
					...item.component,
				};
				const newItem = {
					id: newComponent.id,
					type: COMPONENT,
				};
				setComponents({
					...components,
					[newComponent.id]: newComponent,
				});
				setLayout(handleMoveSidebarComponentIntoParent(layout, splitDropZonePath, newItem));
				return;
			}

			// move down here since sidebar items dont have path
			const splitItemPath = item.path.split('-');
			const pathToItem = splitItemPath.slice(0, -1).join('-');

			// 2. Pure move (no create)
			if (splitItemPath.length === splitDropZonePath.length) {
				// 2.a. move within parent
				if (pathToItem === pathToDropZone) {
					setLayout(handleMoveWithinParent(layout, splitDropZonePath, splitItemPath));
					return;
				}

				// 2.b. OR move different parent
				// TODO FIX columns. item includes children
				setLayout(handleMoveToDifferentParent(layout, splitDropZonePath, splitItemPath, newItem));
				return;
			}

			// 3. Move + Create
			setLayout(handleMoveToDifferentParent(layout, splitDropZonePath, splitItemPath, newItem));
		},
		[layout, components]
	);

	const renderRow = (row: any, currentPath: any) => {
		return <Row key={row.id} data={row} handleDrop={handleDrop} components={components} path={currentPath} />;
	};

	const componentMap: { [key: string]: React.ComponentType<any> } = {
		MuiTypography: Typography,
		MuiGrid: Grid,
		// Add other component types here
	};
	const moveItem = (dragIndex: number, hoverIndex: number) => {
		const dragItem = component[dragIndex];
		const newComponent = [...component];
		newComponent.splice(dragIndex, 1);
		newComponent.splice(hoverIndex, 0, dragItem);
		// console.log(newComponent);
		setComponent(newComponent);
	};

	const RenderComponent = ({ item, index }: { item: any; index: number }) => {
		if (!item) return null; // Guard condition to check for undefined item

		const ref = useRef(null);
		const [{ isDragging }, drag] = useDrag({
			type: 'component',
			item: { id: item.id, index },
			collect: monitor => ({
				isDragging: monitor.isDragging(),
			}),
		});

		const [, drop] = useDrop({
			accept: 'component',
			hover(item: any, monitor) {
				if (item.index !== index) {
					moveItem(item.index, index);
					item.index = index;
				}
			},
		});

		drag(drop(ref));

		return (
			<div ref={ref} style={{ opacity: isDragging ? 0.5 : 1 }}>
				<Typography variant="caption" display="block" gutterBottom>
					{item.type} - ID: {item.id}
				</Typography>
				{item.children &&
					item.children.map((child: any, childIndex: number) => <RenderComponent key={childIndex} item={child} index={childIndex} />)}
			</div>
		);
	};

	const ComponenteDinamico = ({ dynamicComponent }: { dynamicComponent: any[] }) => {
		return (
			<>
				{dynamicComponent.map((c: any) => {
					if (!c) return null; // Guard condition to check for undefined item (or handle as needed
					const { id, type, props, children } = c;
					const Componente = componentMap[type];

					if (!Componente) return null;
					if (children) {
						return (
							<Componente key={id} {...props}>
								<ComponenteDinamico dynamicComponent={children} />
							</Componente>
						);
					}

					return <Componente key={id} {...props} />;
				})}
			</>
		);
	};

	return (
		<>
			<div className="body">
				<div className="sideBar">
					{Object.values(SIDEBAR_ITEMS).map((sideBarItem, index) => (
						<SideBarItem key={sideBarItem.id} data={sideBarItem} />
					))}
				</div>
				<div className="pageContainer">
					<div className="page">
						{layout.map((row, index) => {
							const currentPath = `${index}`;

							return (
								<React.Fragment key={row.id}>
									<DropZone
										className="drop-zone"
										data={{
											path: currentPath,
											childrenCount: layout.length,
										}}
										isLast={false}
										onDrop={handleDrop}
									/>
									{renderRow(row, currentPath)}
								</React.Fragment>
							);
						})}
						<DropZone
							className="drop-zone"
							data={{
								path: `${layout.length}`,
								childrenCount: layout.length,
							}}
							onDrop={handleDrop}
							isLast
						/>
					</div>

					<TrashDropZone
						data={{
							layout,
						}}
						onDrop={handleDropToTrashBin}
					/>
				</div>
			</div>
			<ComponenteDinamico dynamicComponent={component} />
		</>
	);
};

export default DynamicIndex;
