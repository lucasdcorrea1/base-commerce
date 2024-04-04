import { Button, Card } from '@mui/material';

type ProductListProps = {
	products: ProductProps[];
};

type ProductProps = {
	name: string;
	id: number;
	price: number;
};

const ProductList = (props: ProductListProps) => {
	return (
		<div>
			{props.products.map(e => {
				return <Card>{e.name}</Card>;
			})}
		</div>
	);
};

export default ProductList;
