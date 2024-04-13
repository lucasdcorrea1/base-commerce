import { Button, Dialog, DialogContent, DialogTitle, TextField } from '@mui/material';
import { useSession } from 'next-auth/react';
import React, { useState } from 'react';

import 'react-multi-carousel/lib/styles.css';
import { MuiGrid, MuiGridContainer } from './style';
import { Done } from '@mui/icons-material';

type AccountDetails = {};

const AccountDetails = ({}: AccountDetails) => {
	const { data } = useSession();
	const { email, name } = data?.user || {};

	const [changePasswordModal, setChangePasswordModal] = useState<boolean>(false);
	const openChangePasswordModal = () => setChangePasswordModal(true);
	const handleCloseChangePasswordModal = () => setChangePasswordModal(false);

	return (
		<>
			<Dialog open={changePasswordModal} onClose={handleCloseChangePasswordModal}>
				<DialogTitle>Alterar Senha</DialogTitle>
				<DialogContent>
					<MuiGrid item xs={12}>
						<TextField fullWidth required label="Senha antiga" />
					</MuiGrid>
					<MuiGrid item xs={12}>
						<TextField fullWidth required label="Nova senha" />
					</MuiGrid>
					<MuiGrid item xs={12}>
						<TextField fullWidth required label="Confirmar nova senha" />
					</MuiGrid>
					<Button color="success" disableElevation fullWidth variant="contained">
						<Done />
						Salvar
					</Button>
				</DialogContent>
			</Dialog>
			<MuiGridContainer container xs={12}>
				<MuiGrid item xs={12}>
					<TextField
						fullWidth
						required
						disabled
						InputProps={{
							readOnly: true,
						}}
						defaultValue={name}
						label="Nome Completo"
					/>
				</MuiGrid>
				<MuiGrid item xs={12}>
					<TextField
						fullWidth
						disabled
						InputProps={{
							readOnly: true,
						}}
						defaultValue={email}
						label="E-mail"
					/>
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="CPF" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="RG" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="Sexo" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					{/* <DatePicker /> */}
					<TextField fullWidth required label="Data de Nascimento" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="Telefone" />
				</MuiGrid>
				<MuiGrid item xs={6}>
					<TextField fullWidth required label="Telefone Adicional" />
				</MuiGrid>
				<MuiGrid item xs={12} display="flex" justifyContent="center">
					<Button onClick={openChangePasswordModal} disableElevation variant="text">
						Alterar Senha
					</Button>
				</MuiGrid>
				<Button color="success" disableElevation fullWidth variant="contained">
					<Done />
					Salvar Alterações
				</Button>
			</MuiGridContainer>
		</>
	);
};

export default AccountDetails;
