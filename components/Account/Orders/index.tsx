import { Chip } from '@mui/material';
import { useSession } from 'next-auth/react';
import React from 'react';

import 'react-multi-carousel/lib/styles.css';

import { Visibility } from '@mui/icons-material';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

type OrdersProps = {};

function createData(orderId: string, status: string, date: string, total: number, actions: string) {
	return { orderId, status, date, total, actions };
}

const Orders = ({}: OrdersProps) => {
	const rows = [
		createData('1080', 'Entregue', '10/10/2021', 100, 'Detalhes'),
		createData('1083', 'Enviado', '10/10/2021', 100, 'Detalhes'),
	];

	return (
		<>
			<TableContainer component={Paper}>
				<Table aria-label="simple table">
					<TableHead>
						<TableRow>
							<TableCell>Pedido</TableCell>
							<TableCell align="right">Status</TableCell>
							<TableCell align="right">Ações</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{rows.map(row => (
							<TableRow key={row.orderId} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
								<TableCell component="th" scope="row">
									#{row.orderId}
								</TableCell>
								<TableCell align="right">
									<Chip label={row.status} color={row.status === 'Entregue' ? 'success' : 'primary'}></Chip>
								</TableCell>

								<TableCell align="right">
									<Visibility />
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</>
	);
};

export default Orders;
