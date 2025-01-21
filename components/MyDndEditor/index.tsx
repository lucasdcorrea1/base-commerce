// MyDndEditor.tsx

import { useDynamicContext } from '@/contexts/DynamicContext';
import { Button } from '@mui/material';
import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { visiblePropsMap } from '../componentsMap';

// 1) Mocks de componentes disponíveis - observe que alguns já têm props
const availableBlocks = [
	{
		id: 'Alerta Informações',
		type: 'ModalNewsletter',
		theme: 'default',
		props: {
			open: 'openModalNewsletter',
			onClose: 'handleCloseModalNewsLetter',
		},
	},
	{
		id: 'Carousel de Imagens',
		type: 'Carousel',
		theme: 'default',
		props: {},
	},
	{
		id: 'Lista de serviços',
		type: 'ServiceList',
		theme: 'default',
		props: {},
	},
	{
		id: 'Lista de Produtos',
		type: 'ProductList',
		theme: 'default',
		props: {
			xs: 6,
			title: 'Mais vendidos',
			maxItems: 6,
			priority: 'component',
			products: 'home.products',
		},
	},
	{
		id: 'Slider de Produtos',
		type: 'ProductSlider',
		theme: 'default',
		props: {
			title: 'Promoção Verão 2025',
			products: 'home.products',
		},
	},
	{
		id: 'Banner Promocional',
		type: 'PromotionalBanner',
		theme: 'default',
		props: {
			src: '/assets/images/banners/promo_01.jpg',
		},
	},
	{
		id: 'Banner Promocional 2',
		type: 'PromotionalBanner2',
		theme: 'default',
		props: {
			src: 'https://bazaar.ui-lib.com/assets/images/products/bg-gradient.png',
		},
	},
	{
		id: 'Scroll Banner',
		type: 'ScrollingBanner',
		theme: 'default',
		props: {},
	},
];

// 2) Editor principal
export default function MyDndEditor() {
	// layoutBlocks => array final de { type, theme, props }
	const [layoutBlocks, setLayoutBlocks] = useState<any[]>([]);
	const { saveTemplate } = useDynamicContext();

	// Ao soltar um item (drag end)
	const onDragEnd = (result: any) => {
		const { source, destination, draggableId } = result;
		if (!destination) return;
		if (source.droppableId === destination.droppableId && source.index === destination.index) {
			return;
		}

		// Painel esquerdo -> Painel direito
		if (source.droppableId === 'AVAILABLE_BLOCKS' && destination.droppableId === 'LAYOUT_BLOCKS') {
			const block = availableBlocks.find(b => b.id === draggableId);
			if (!block) return;

			// Clona para não afetar a "paleta"
			const newBlock = {
				id: block.id,
				type: block.type,
				theme: block.theme,
				props: { ...block.props },
			};

			const newLayout = Array.from(layoutBlocks);
			newLayout.splice(destination.index, 0, newBlock);
			setLayoutBlocks(newLayout);
		}

		// Reordenar dentro do painel direito
		if (source.droppableId === 'LAYOUT_BLOCKS' && destination.droppableId === 'LAYOUT_BLOCKS') {
			const newLayout = Array.from(layoutBlocks);
			const [movedItem] = newLayout.splice(source.index, 1);
			newLayout.splice(destination.index, 0, movedItem);
			setLayoutBlocks(newLayout);
		}
	};

	// Deletar um bloco
	const handleDelete = (index: number) => {
		setLayoutBlocks(prev => prev.filter((_, i) => i !== index));
	};

	// Mudar o theme de um bloco específico
	const handleThemeChange = (index: number, newTheme: string) => {
		setLayoutBlocks(prev => {
			const updated = [...prev];
			updated[index] = {
				...updated[index],
				theme: newTheme,
			};
			return updated;
		});
	};

	// 3) Função para editar props
	const handlePropChange = (blockIndex: number, propName: string, value: any) => {
		setLayoutBlocks(prev => {
			const updated = [...prev];
			const currentBlock = updated[blockIndex];
			updated[blockIndex] = {
				...currentBlock,
				props: {
					...currentBlock.props,
					[propName]: value,
				},
			};
			return updated;
		});
	};

	// Salvar e imprimir no console
	const handleSave = async () => {
		const jsonData = JSON.stringify(layoutBlocks, null, 2);
		await saveTemplate(jsonData);

		console.log('Layout JSON:', jsonData);
		alert('JSON gerado (ver console):\n' + jsonData);
	};

	// 4) Renderiza o “formulário de props” para cada type
	const renderPropsForm = (block: any, index: number) => {
		const { type, props } = block;

		// Pegamos as props que devem ser exibidas
		const visibleProps = visiblePropsMap[type] || [];

		if (visibleProps.length === 0) {
			// Nenhuma prop visível, então não renderiza nada
			return null;
		}

		return (
			<div style={{ marginTop: 8 }}>
				{visibleProps.map(propName => (
					<label style={{ display: 'block' }} key={propName}>
						{propName}:
						<input
							style={{ marginLeft: 4 }}
							value={props[propName] || ''}
							onChange={e => handlePropChange(index, propName, e.target.value)}
						/>
					</label>
				))}
			</div>
		);
	};

	return (
		<div style={{ display: 'flex', gap: '2rem' }}>
			{/* DRAG CONTEXT */}
			<DragDropContext onDragEnd={onDragEnd}>
				{/* Painel ESQUERDO */}
				<Droppable droppableId="AVAILABLE_BLOCKS" isDropDisabled={true} type="BLOCK">
					{provided => (
						<div
							ref={provided.innerRef}
							{...provided.droppableProps}
							style={{
								width: 250,
								padding: 10,
								border: '1px solid gray',
								minHeight: 400,
							}}
						>
							<h3>Blocos Disponíveis</h3>
							<Button variant="contained" onClick={handleSave}>
								Salvar Layout
							</Button>
							<br />
							<br />
							{availableBlocks.map((item, index) => (
								<Draggable draggableId={item.id} index={index} key={item.id}>
									{providedDrag => (
										<div
											ref={providedDrag.innerRef}
											{...providedDrag.draggableProps}
											{...providedDrag.dragHandleProps}
											style={{
												userSelect: 'none',
												padding: 8,
												marginBottom: 8,
												background: '#eee',
												border: '1px solid #aaa',
												...providedDrag.draggableProps.style,
											}}
										>
											<strong>{item.id}</strong>
										</div>
									)}
								</Draggable>
							))}
							{provided.placeholder}
						</div>
					)}
				</Droppable>

				{/* Painel DIREITO (canvas) */}
				<Droppable droppableId="LAYOUT_BLOCKS" type="BLOCK">
					{provided => (
						<div
							ref={provided.innerRef}
							{...provided.droppableProps}
							style={{
								flex: 1,
								padding: 10,
								border: '1px solid blue',
								minHeight: 400,
							}}
						>
							<h3>Layout (Arraste aqui)</h3>
							{layoutBlocks.map((block, index) => (
								<Draggable draggableId={`layout-${index}`} index={index} key={`layout-${index}`}>
									{providedDrag => (
										<div
											ref={providedDrag.innerRef}
											{...providedDrag.draggableProps}
											{...providedDrag.dragHandleProps}
											style={{
												userSelect: 'none',
												padding: 8,
												marginBottom: 8,
												background: '#fafafa',
												border: '1px dashed #ccc',
												...providedDrag.draggableProps.style,
											}}
										>
											<p style={{ margin: 0 }}>
												<strong>{block.id}</strong> - <em>{block.theme}</em>
											</p>

											{/* Seletor de Theme */}
											<div style={{ marginTop: 8 }}>
												<label style={{ marginRight: 6 }}>Template:</label>
												<select value={block.theme} onChange={e => handleThemeChange(index, e.target.value)}>
													<option value="default">Default</option>
													<option value="neon">Neon</option>
												</select>
											</div>

											{/* Formulário de edição das props de cada tipo */}
											{renderPropsForm(block, index)}

											<Button color="error" onClick={() => handleDelete(index)} style={{ marginTop: 8 }}>
												Remover
											</Button>
										</div>
									)}
								</Draggable>
							))}
							{provided.placeholder}
						</div>
					)}
				</Droppable>
			</DragDropContext>
		</div>
	);
}
