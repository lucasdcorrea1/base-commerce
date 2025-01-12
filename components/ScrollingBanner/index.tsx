// MarqueeText.tsx
import React, { useEffect, useState } from 'react';
import { ScrollingBanner, ScrollingContent, ScrollingItem } from './style';
import { useStoreTheme } from '@/themes/default/Provider/ThemeProvider';
import { Banner } from '@/models/BannerInterface';

const MarqueeText = () => {
	const [bannerList, setBannerList] = useState<Banner[]>([]);
	const { fetchBanners } = useStoreTheme();

	useEffect(() => {
		fetchBanners().then((res: Banner[]) => {
			setBannerList(res);
		});
	}, [fetchBanners]);

	if (!bannerList.length) return null;

	return (
		<ScrollingBanner>
			<ScrollingContent>
				{bannerList.map((item, index) => (
					<ScrollingItem key={index}>{item.description}</ScrollingItem>
				))}
			</ScrollingContent>
		</ScrollingBanner>
	);
};

export default MarqueeText;
