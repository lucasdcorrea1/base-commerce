import React from 'react';
import { ScrollingBanner, ScrollingText, ScrollingTextSpan, StyledChip } from './style';

type MarqueeTextProps = {};

const MarqueeText = ({}: MarqueeTextProps) => (
	<ScrollingBanner>
		<ScrollingText>
			Ganhe <ScrollingTextSpan>5%</ScrollingTextSpan> de desconto com o cupom<ScrollingTextSpan> primeira5</ScrollingTextSpan>.
		</ScrollingText>
	</ScrollingBanner>
);

export default MarqueeText;
