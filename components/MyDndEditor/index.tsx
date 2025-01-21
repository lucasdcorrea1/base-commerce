// MyDndEditor.tsx

import { useDynamicContext } from '@/contexts/DynamicContext';
import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

// 1) Mocks de componentes disponíveis - observe que alguns já têm props
const availableBlocks = [
	{
		id: 'ModalNewsletter-default',
		type: 'ModalNewsletter',
		theme: 'default',
		props: {
			open: 'openModalNewsletter',
			onClose: 'handleCloseModalNewsLetter',
		},
	},
	{
		id: 'Carousel-default',
		type: 'Carousel',
		theme: 'default',
		props: {},
	},
	{
		id: 'Carousel-neon',
		type: 'Carousel',
		theme: 'neon',
		props: {},
	},
	{
		id: 'ServiceList-default',
		type: 'ServiceList',
		theme: 'default',
		props: {},
	},
	{
		id: 'ServiceList-neon',
		type: 'ServiceList',
		theme: 'neon',
		props: {},
	},
	{
		id: 'ProductSlider-default',
		type: 'ProductSlider',
		theme: 'default',
		props: {
			title: 'Promoção Verão 2025',
			products: 'home.products',
		},
	},
	{
		id: 'PromotionalBanner-default',
		type: 'PromotionalBanner',
		theme: 'default',
		props: {
			src: '/assets/images/banners/promo_01.jpg',
		},
	},
	{
		id: 'ProductList-neon',
		type: 'ProductList',
		theme: 'neon',
		props: {
			xs: 6,
			title: 'Mais vendidos',
			maxItems: 6,
			priority: 'component',
			products: 'home.products',
		},
	},
	{
		id: 'PromotionalBanner2-neon',
		type: 'PromotionalBanner2',
		theme: 'neon',
		props: {
			src: 'https://bazaar.ui-lib.com/assets/images/products/bg-gradient.png',
		},
	},
	{
		id: 'PromotionalBanner-neon',
		type: 'PromotionalBanner',
		theme: 'neon',
		props: {
			src: '/assets/images/banners/promo_02.jpeg',
		},
	},
	{
		id: 'ScrollingBanner-default',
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

		// Exemplo simples: dependendo do type, exibimos inputs específicos
		switch (type) {
			case 'ProductSlider':
				return (
					<div style={{ marginTop: 8 }}>
						<label style={{ display: 'block' }}>
							Title:
							<input style={{ marginLeft: 4 }} value={props.title || ''} onChange={e => handlePropChange(index, 'title', e.target.value)} />
						</label>
						<label style={{ display: 'block' }}>
							Products:
							<input
								style={{ marginLeft: 4 }}
								value={props.products || ''}
								onChange={e => handlePropChange(index, 'products', e.target.value)}
							/>
						</label>
					</div>
				);

			case 'PromotionalBanner':
			case 'PromotionalBanner2':
				return (
					<div style={{ marginTop: 8 }}>
						<label style={{ display: 'block' }}>
							src:
							<input style={{ marginLeft: 4 }} value={props.src || ''} onChange={e => handlePropChange(index, 'src', e.target.value)} />
						</label>
					</div>
				);

			case 'ProductList':
				return (
					<div style={{ marginTop: 8 }}>
						<label style={{ display: 'block' }}>
							title:
							<input style={{ marginLeft: 4 }} value={props.title || ''} onChange={e => handlePropChange(index, 'title', e.target.value)} />
						</label>
						<label style={{ display: 'block' }}>
							xs:
							<input style={{ marginLeft: 4 }} value={props.xs || ''} onChange={e => handlePropChange(index, 'xs', e.target.value)} />
						</label>
						<label style={{ display: 'block' }}>
							maxItems:
							<input
								style={{ marginLeft: 4 }}
								type="number"
								value={props.maxItems || ''}
								onChange={e => handlePropChange(index, 'maxItems', e.target.value)}
							/>
						</label>
						<label style={{ display: 'block' }}>
							priority:
							<input
								style={{ marginLeft: 4 }}
								value={props.priority || ''}
								onChange={e => handlePropChange(index, 'priority', e.target.value)}
							/>
						</label>
						<label style={{ display: 'block' }}>
							products:
							<input
								style={{ marginLeft: 4 }}
								value={props.products || ''}
								onChange={e => handlePropChange(index, 'products', e.target.value)}
							/>
						</label>
					</div>
				);

			case 'ModalNewsletter':
				return (
					<div style={{ marginTop: 8 }}>
						<label style={{ display: 'block' }}>
							open:
							<input style={{ marginLeft: 4 }} value={props.open || ''} onChange={e => handlePropChange(index, 'open', e.target.value)} />
						</label>
						<label style={{ display: 'block' }}>
							onClose:
							<input
								style={{ marginLeft: 4 }}
								value={props.onClose || ''}
								onChange={e => handlePropChange(index, 'onClose', e.target.value)}
							/>
						</label>
					</div>
				);

			default:
				// Ex: Carousel, ServiceList, ScrollingBanner...
				return null;
		}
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
											<strong>{item.type}</strong> - <em>{item.theme}</em>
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
												<strong>{block.type}</strong> - <em>{block.theme}</em>
											</p>

											{/* Seletor de Theme */}
											<div style={{ marginTop: 8 }}>
												<label style={{ marginRight: 6 }}>Theme:</label>
												<select value={block.theme} onChange={e => handleThemeChange(index, e.target.value)}>
													<option value="default">Default</option>
													<option value="neon">Neon</option>
												</select>
											</div>

											{/* Formulário de edição das props de cada tipo */}
											{renderPropsForm(block, index)}

											<button onClick={() => handleDelete(index)} style={{ marginTop: 8 }}>
												Remover
											</button>
										</div>
									)}
								</Draggable>
							))}
							{provided.placeholder}
						</div>
					)}
				</Droppable>
			</DragDropContext>

			{/* Coluna de Ações */}
			<div>
				<button onClick={handleSave}>Salvar Layout</button>
				<pre style={{ marginTop: 20 }}>{JSON.stringify(layoutBlocks, null, 2)}</pre>
			</div>
		</div>
	);
}
