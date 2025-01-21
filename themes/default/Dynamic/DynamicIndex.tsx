import React from 'react';

import dynamic from 'next/dynamic';

const DynamicIndex = () => {
	const MyDndEditor = dynamic(() => import('@/components/MyDndEditor'), {
		ssr: false,
	});

	return <MyDndEditor />;
};

export default DynamicIndex;
