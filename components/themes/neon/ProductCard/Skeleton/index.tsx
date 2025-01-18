import { Skeleton } from '@mui/material';
import { MuiBox } from './style';

const ProductCardSkeleton = () => {
	return (
		<MuiBox>
			<Skeleton variant="circular" width={100} height={100} />
			<Skeleton variant="rounded" width="80%" height={30} />
			<Skeleton variant="rounded" width="40%" height={40} />
			<Skeleton variant="rounded" width="50%" height={20} />
			<Skeleton variant="rounded" width="80%" height={40} />
		</MuiBox>
	);
};

export default ProductCardSkeleton;
