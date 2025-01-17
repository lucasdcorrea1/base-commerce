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
export const handleUpdateLayout = (layout: any[], items: any[]) => {
	const updatedLayout = [...layout];

	items.forEach(item => {
		const { component } = item;
		if (!component) return; // Adiciona esta linha para evitar o erro se component for undefined

		const updateChildren = (children: any[]): any[] => {
			return children.map(child => {
				if (child.id === component.id) {
					return {
						...child,
						...component,
					};
				} else if (child.children) {
					return {
						...child,
						children: updateChildren(child.children),
					};
				} else {
					return child;
				}
			});
		};

		// Encontrar o índice do componente correspondente no layout
		const layoutIndex = updatedLayout.findIndex(
			l => l.id === component.id || (l.children && l.children.some((c: any) => c.id === component.id))
		);

		if (layoutIndex !== -1) {
			updatedLayout[layoutIndex] = {
				...updatedLayout[layoutIndex],
				children: updateChildren(updatedLayout[layoutIndex].children),
			};
		}
	});

	return updatedLayout;
};

const initialData = {
	components: {
		// component0: { id: 50, type: 'MuiTypography', content: 'Novo Texto' },
		// component1: { id: 'component1', type: 'image', content: 'Some image' },
		// component2: { id: 'component2', type: 'email', content: 'Some email' },
		// component3: { id: 'component3', type: 'name', content: 'Some name' },
		// component4: { id: 'component4', type: 'phone', content: 'Some phone' },
	},
};

const SIDEBAR_ITEMS = [
	{
		id: Math.floor(Math.random() * 9000) + 1000,
		type: SIDEBAR_ITEM,
		component: {
			type: 'MuiTypography',
			content: 'Some input',
		},
	},
	{
		id: Math.floor(Math.random() * 9000) + 1000,
		type: SIDEBAR_ITEM,
		component: {
			type: 'MuiGrid',
			content: 'Some name',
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
import { Component, componentMap } from '@/models/DynamicInterface';

const DynamicIndex = () => {
	const initialComponents = initialData.components;
	const [components, setComponents] = useState(initialComponents);
	const { component, setComponent } = useDynamicContext();
	// const [layout, setComponent] = useState(component);

	const handleDropToTrashBin = useCallback(
		(_dropZone: any, item: { path: string }) => {
			const splitItemPath = item.path.split('-');
			setComponent(handleRemoveItemFromLayout(component, splitItemPath));
		},
		[component]
	);

	// useEffect(() => {
	// 	console.log({ component });
	// }, [component]);

	const handleDrop = useCallback(
		(dropZone: { path: string; childrenCount: number; items: any }, item: any) => {
			// console.log('dropZone', dropZone);
			// console.log(item.type);
			if (!item.type) {
				const findComponent = (components: Component[], id: any): Component | null => {
					for (const comp of components) {
						if (comp.id === id) {
							return comp;
						}
						if (Array.isArray(comp.children)) {
							const result = findComponent(comp.children, id);
							if (result) {
								return result;
							}
						}
					}
					return null;
				};

				const foundComponent = findComponent(component, item.id);
				if (foundComponent) {
					item.type = item.type === SIDEBAR_ITEM ? SIDEBAR_ITEM : foundComponent.type;
					item.component = foundComponent;
				}
			}

			// console.log('components', component);
			// if (item.type) {
			// 	item = components.
			// }
			const splitDropZonePath = dropZone.path.split('-');
			const pathToDropZone = splitDropZonePath.slice(0, -1).join('-');

			const newItem: any = {
				...item.component,
			};

			if (item.component.children) {
				newItem.children = item.component.children;
			}

			if (item.type === COLUMN) {
				newItem.children = item.children;
			}

			// sidebar into

			if (item.type === SIDEBAR_ITEM) {
				// 1. Move sidebar item into page
				const newComponent = {
					id: Math.floor(Math.random() * 9000) + 1000,
					...item.component,
				};

				const newItem: any = {
					id: newComponent.id,
					type: newComponent.type,
				};

				if (newComponent.type === 'MuiTypography') {
					const variants = ['h1', 'h2', 'h3', 'h4', 'h5', 'subtitle1', 'subtitle2'];
					const randomVariant = variants[Math.floor(Math.random() * variants.length)];

					newItem.props = {
						children: `Novo Texto ${Math.floor(Math.random() * 100)}`,
						variant: randomVariant,
						fontWeight: Math.floor(Math.random() * 1000).toString(),
					};
				}

				if (newComponent.type === 'MuiGrid') {
					if (splitDropZonePath.length === 1) {
						newItem.props = {
							container: 'True',
							gap: '2',
						};
					} else {
						const items = dropZone.items;
						const xs = Math.floor(12 / (dropZone.childrenCount + 1)).toString();

						items.map((item: any) => {
							item.props.xs = xs;
						});

						setComponent(handleUpdateLayout(component, items));
						newItem.props = {
							item: 'True',
							xs: xs,
						};
					}
				}

				if (newComponent.children) {
					newItem.children = newComponent.children;
				}

				setComponents({
					...components,
					[newComponent.id]: newComponent,
				});
				setComponent(handleMoveSidebarComponentIntoParent(component, splitDropZonePath, newItem));
				return;
			}

			// move down here since sidebar items dont have path
			const splitItemPath = item.path?.split('-') ?? dropZone.path.split('-');
			const pathToItem = splitItemPath.slice(0, -1).join('-');

			// 2. Pure move (no create)
			if (splitItemPath.length === splitDropZonePath.length) {
				// 2.a. move within parent
				if (pathToItem === pathToDropZone) {
					setComponent(handleMoveWithinParent(component, splitDropZonePath, splitItemPath));
					return;
				}

				// 2.b. OR move different parent
				// TODO FIX columns. item includes children
				setComponent(handleMoveToDifferentParent(component, splitDropZonePath, splitItemPath, newItem));
				return;
			}

			// 3. Move + Create
			setComponent(handleMoveToDifferentParent(component, splitDropZonePath, splitItemPath, newItem));
		},
		[component, components]
	);

	const renderRow = (row: any, currentPath: any) => {
		return <Row key={row.id} data={row} handleDrop={handleDrop} components={components} path={currentPath} />;
	};

	const moveItem = (dragIndex: number, hoverIndex: number) => {
		const dragItem = component[dragIndex];
		const newComponent = [...component];
		newComponent.splice(dragIndex, 1);
		newComponent.splice(hoverIndex, 0, dragItem);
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

	useEffect(() => {
		console.log({ component });
	}, [component]);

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
						{component.map((row, index) => {
							const currentPath = `${index}`;
							return (
								<React.Fragment key={row.id}>
									<DropZone
										className="drop-zone"
										data={{
											path: currentPath,
											childrenCount: component.length,
										}}
										isLast={false}
										onDrop={handleDrop}
									/>
									{renderRow(row, currentPath)}
								</React.Fragment>
							);
						})}
						{/* <DropZone
							className="drop-zone"
							data={{
								path: `${component.length}`,
								childrenCount: component.length,
							}}
							onDrop={handleDrop}
							isLast
						/> */}
					</div>

					<TrashDropZone
						data={{
							component,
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
