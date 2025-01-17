import React, { useEffect, useRef } from 'react';
import { useDrag } from 'react-dnd';
import { COMPONENT } from './constants';
import { componentMap } from '@/models/DynamicInterface';
const style = {
	border: '1px dashed black',
	padding: '0.5rem 1rem',
	backgroundColor: 'white',
	cursor: 'move',
};
const Component = ({ data, path }) => {
	const ref = useRef(null);

	const [{ isDragging }, drag] = useDrag({
		type: 'component',
		item: { id: data.id, path },
		collect: monitor => ({
			isDragging: monitor.isDragging(),
		}),
	});

	const opacity = isDragging ? 0 : 1;
	drag(ref);

	const ComponenteDinamico = ({ dynamicComponent }) => {
		// console.log({ dynamicComponent });
		if (!dynamicComponent) return null;
		const Componente = componentMap[dynamicComponent.type];
		// const children = dynamicComponent.children;
		// console.log({ dynamicComponent });
		const { id, type, props, children } = dynamicComponent;

		if (!type) return null;
		if (children) {
			return (
				<Componente key={id} {...props}>
					<ComponenteDinamico dynamicComponent={children} />
				</Componente>
			);
		} else {
			return (
				<>
					<Componente key={id} {...props} />
				</>
			);
		}
	};
	// return (
	// 	<>
	// 		{dynamicComponent.map((c: any) => {
	// 			if (!c) return null; // Guard condition to check for undefined item (or handle as needed
	// 			const { id, type, props, children } = c;
	// 			const Componente = componentMap[type];

	// 			if (!Componente) return null;
	// 			if (children) {
	// 				return (
	// 					<Componente key={id} {...props}>
	// 						<ComponenteDinamico dynamicComponent={children} />
	// 					</Componente>
	// 				);
	// 			}

	// 			return <Componente key={id} {...props} />;
	// 		})}
	// 	</>
	// );

	return (
		<div ref={ref} style={{ ...style, opacity }} className="component draggable">
			<ComponenteDinamico dynamicComponent={data}></ComponenteDinamico>
		</div>
	);
};
export default Component;
