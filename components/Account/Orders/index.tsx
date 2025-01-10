import { Button, Chip, Tooltip } from '@mui/material';
import React, { useEffect, useState } from 'react';

import 'react-multi-carousel/lib/styles.css';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useOrderContext } from '@/contexts/OrderContext';
import { Order } from '@/models/OrderInterface';
import { useGlobalContext } from '@/contexts/GlobalContext';

const Orders = () => {
	const { getOrders } = useOrderContext();
	const { setLoading } = useGlobalContext();
	const [orders, setOrders] = useState<Order[]>([]);

	useEffect(() => {
		setLoading(true);
		getOrders()
			.then((res: Order[]) => {
				if (res.length) {
					setOrders(res);
				}
			})
			.finally(() => setLoading(false));
	}, []);

	return (
		<TableContainer component={Paper}>
			<Table aria-label="orders table">
				<TableHead>
					<TableRow>
						<TableCell>Pedido</TableCell>
						<TableCell align="right">Data do Pedido</TableCell>
						<TableCell align="right">Valor Total</TableCell>
						<TableCell align="right">Status do Pagamento</TableCell>
						<TableCell align="right">Data de Vencimento</TableCell>
						<TableCell align="right">Ações</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{orders.map((order: Order) => (
						<TableRow key={order.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
							<TableCell component="th" scope="row">
								#{order.id}
							</TableCell>
							<TableCell align="right">{new Date(order.orderDate).toLocaleDateString()}</TableCell>
							<TableCell align="right">R$ {order.totalPrice.toFixed(2)}</TableCell>
							<TableCell align="right">
								<Chip
									label={
										order.payment?.status === 'CONFIRMED'
											? 'Confirmado'
											: order.payment?.status === 'PENDING'
											? 'Pendente'
											: 'Sem Pagamento'
									}
									color={order.payment?.status === 'CONFIRMED' ? 'success' : order.payment?.status === 'PENDING' ? 'warning' : 'default'}
								/>
							</TableCell>
							<TableCell align="right">
								{order.payment?.dueDate ? new Date(order.payment.dueDate).toLocaleDateString() : 'Sem Data'}
							</TableCell>
							<TableCell align="right">
								<Tooltip title={order.payment?.description || 'Sem Descrição'}>
									<Button
										variant="outlined"
										size="small"
										color="primary"
										onClick={() => window.open(order.payment?.invoiceUrl, '_blank')}
										disabled={!order.payment?.invoiceUrl}
									>
										Ver Pagamento
									</Button>
								</Tooltip>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};

export default Orders;
