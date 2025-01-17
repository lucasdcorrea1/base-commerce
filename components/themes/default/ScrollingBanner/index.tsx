// MarqueeText.tsx
import React, { useEffect, useState } from 'react';
import { ScrollingBanner, ScrollingContent, ScrollingItem } from './style';

import { useStoreTheme } from '@/themes/default/Provider/ThemeProvider';
import { Banner } from '@/models/BannerInterface';

const MarqueeText: React.FC = () => {
	const [bannerList, setBannerList] = useState<Banner[]>([]);
	const { fetchBanners } = useStoreTheme();

	useEffect(() => {
		fetchBanners().then(res => {
			setBannerList(res || []);
		});
	}, [fetchBanners]);

	if (!bannerList.length) return null;

	const factor = 1.5;
	const duration = 10 * bannerList.length;

	const duplicatedBanners = [...bannerList, ...bannerList];
	return (
		<ScrollingBanner>
			<ScrollingContent bannerCount={duplicatedBanners.length} factor={factor} duration={duration}>
				{duplicatedBanners.map((banner, i) => (
					<ScrollingItem key={i}>{banner.description}</ScrollingItem>
				))}
			</ScrollingContent>
		</ScrollingBanner>
	);
};

export default MarqueeText;
