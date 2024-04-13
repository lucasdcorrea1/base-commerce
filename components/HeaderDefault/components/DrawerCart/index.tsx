import { Close, LocalMallOutlined, ShoppingBagOutlined } from '@mui/icons-material';

import {
	MuiBox,
	MuiTypograpyhy,
	MuiBoxActions,
	MuiBoxtitle,
	MuiButton,
	MuiContainer,
	MuiDrawer,
	MuiIconButton,
	CartEmpty,
	MuiBoxCartEmpty,
} from './style';

import { toMoney } from '@/utils/mask';
import { useCartContext } from '@/contexts/CartContext';
import ProductCardCart from '@/components/ProductCardCart';
import { useRouter } from 'next/router';
type DrawerCartProps = {
	open: boolean;
	onClose: () => void;
};

const DrawerCart = ({ open, onClose }: DrawerCartProps) => {
	const { cartItems, getTotalPrice } = useCartContext();
	const router = useRouter();
	const handleCartPage = () => {
		router.push('/cart');
	};
	return (
		<MuiDrawer anchor="right" open={open} title="Cart" onClose={onClose}>
			<MuiBoxtitle>
				<MuiBox>
					<ShoppingBagOutlined />
					<MuiTypograpyhy variant="subtitle2">{cartItems.length} items</MuiTypograpyhy>
				</MuiBox>
				<MuiIconButton onClick={onClose}>
					<Close />
				</MuiIconButton>
			</MuiBoxtitle>
			{cartItems.length > 0 ? (
				<>
					<MuiContainer>
						{cartItems.map(product => (
							<ProductCardCart id={product.id} src={product.src} title={product.title} price={product.price} />
						))}
					</MuiContainer>
					<MuiBoxActions>
						<MuiTypograpyhy variant="subtitle1" fontWeight={600}>
							Total: {toMoney(getTotalPrice())}
						</MuiTypograpyhy>
						<MuiButton fullWidth variant="contained" disableElevation>
							Comprar Agora
						</MuiButton>
						<MuiButton onClick={handleCartPage} fullWidth variant="outlined" disableElevation>
							Ver carrinho
						</MuiButton>
					</MuiBoxActions>
				</>
			) : (
				<MuiBoxCartEmpty>
					<LocalMallOutlined fontSize="large" />
					<CartEmpty>Seu carrinho está vazio :(</CartEmpty>
				</MuiBoxCartEmpty>
			)}
		</MuiDrawer>
	);
};

export default DrawerCart;
