import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import MuiButton from '@/components/Button';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
	loading: () => <p>Carregando...</p>,
	ssr: false,
});

const HomePage = () => {
	const [showComponent, setShowComponent] = useState(false);

	const handleClick = () => {
		setShowComponent(true);
	};

	return (
		<div>
			<MuiButton onClick={handleClick}>Mostrar Componente Pesado</MuiButton>
			{showComponent && <HeavyComponent />}
		</div>
	);
};

export default HomePage;
