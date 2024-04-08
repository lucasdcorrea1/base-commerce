import { Close, ShoppingBagOutlined } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { MuiBox, MuiTypograpyhy, MuiBoxActions, MuiBoxtitle, MuiButton, MuiContainer, MuiDrawer, MuiIconButton } from './style';
import ProductCard from './components/ProductCard';
import { toMoney } from '@/utils/mask';
type DrawerCartProps = {
	open: boolean;
	onClose: () => void;
};

const DrawerCart = ({ open, onClose }: DrawerCartProps) => {
	const cart = {
		products: [
			{
				id: 1,
				src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F19.BlackWhiteSweater.png&w=384&q=75',
				title: 'Camiseta preta e branca',
				price: 99.99,
			},
			{
				id: 2,
				src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F1.SilverHighNeckSweater.png&w=384&q=75',
				title: 'Camiseta aconchegante verde',
				price: 299.99,
			},
			{
				id: 3,
				src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F21.YellowCasualSweater.png&w=384&q=75',
				title: 'Roupa Amarela Casual',
				price: 59.9,
			},
			{
				id: 4,
				src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
				title: 'Calça Jeans',
				price: 119.9,
			},
			{
				id: 5,
				src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
				title: 'Calça Jeans',
				price: 119.9,
			},
			{
				id: 6,
				src: 'https://bazaar.ui-lib.com/_next/image?url=%2Fassets%2Fimages%2Fproducts%2FFashion%2FClothes%2F4.DenimBlueJeans.png&w=384&q=75',
				title: 'Calça Jeans',
				price: 119.9,
			},
		],
	};

	return (
		<MuiDrawer anchor="right" open={open} title="Cart" onClose={onClose}>
			<MuiBoxtitle>
				<MuiBox>
					<ShoppingBagOutlined />
					<MuiTypograpyhy variant="subtitle2">3 items</MuiTypograpyhy>
				</MuiBox>
				<MuiIconButton onClick={onClose}>
					<Close />
				</MuiIconButton>
			</MuiBoxtitle>
			<MuiContainer>
				{cart.products.map(product => (
					<ProductCard src={product.src} title={product.title} price={product.price} />
				))}
			</MuiContainer>
			<MuiBoxActions>
				<MuiTypograpyhy variant="subtitle1" fontWeight={600}>
					Total: {toMoney(4999.9)}
				</MuiTypograpyhy>
				<MuiButton fullWidth variant="contained" disableElevation>
					Comprar Agora
				</MuiButton>
				<MuiButton fullWidth variant="outlined" disableElevation>
					Ver carrinho
				</MuiButton>
			</MuiBoxActions>
		</MuiDrawer>
	);
};

export default DrawerCart;
