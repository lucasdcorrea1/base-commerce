import { Button, TextField } from '@mui/material';
import { useSession } from 'next-auth/react';
import React from 'react';

import 'react-multi-carousel/lib/styles.css';
import { MuiGrid, MuiGridContainer } from './style';
import { Done } from '@mui/icons-material';

type Address = {};

const Address = ({}: Address) => {
	return (
		<>
			<MuiGridContainer container xs={12}>
				<MuiGrid item xs={12}>
					<TextField fullWidth required label="CEP" />
				</MuiGrid>
				<MuiGrid item xs={12}>
					<TextField fullWidth required label="Endereço" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth label="Número" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="Bairro" />
				</MuiGrid>
				<MuiGrid item xs={12}>
					<TextField fullWidth required label="Complemento" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="Cidade" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="Estado" />
				</MuiGrid>
				<Button color="success" disableElevation fullWidth variant="contained">
					<Done />
					Salvar Alterações
				</Button>
			</MuiGridContainer>
		</>
	);
};

export default Address;
