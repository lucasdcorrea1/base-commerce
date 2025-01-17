// MarqueeText.tsx
import React, { useEffect, useState } from 'react';
import { ScrollingBanner, ScrollingContent, ScrollingItem } from './style';

import { useStoreTheme } from '@/themes/neon/Provider/ThemeProvider';
import { Banner } from '@/models/BannerInterface';

const MarqueeTextSecondary: React.FC = () => {
	const [bannerList, setBannerList] = useState<Banner[]>([]);
	const { fetchBanners } = useStoreTheme();

	useEffect(() => {
		fetchBanners().then(res => {
			setBannerList(res || []);
		});
	}, [fetchBanners]);

	if (!bannerList.length) return null;

	const factor = 2;
	const duration = 30 * bannerList.length;

	return (
		<ScrollingBanner>
			<ScrollingContent bannerCount={bannerList.length} factor={factor} duration={duration}>
				{bannerList.map((banner, i) => (
					<ScrollingItem key={i}>{banner.description}</ScrollingItem>
				))}
			</ScrollingContent>
		</ScrollingBanner>
	);
};

export default MarqueeTextSecondary;
