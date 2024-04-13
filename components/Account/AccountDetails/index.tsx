import React, { useState, useEffect } from 'react';
import { Button, Dialog, DialogContent, DialogTitle, TextField, Grid } from '@mui/material';
import { useSession } from 'next-auth/react';
import { Done } from '@mui/icons-material';
import MuiContainer from '@/components/shared/MuiContainer';
import { useAccountContext } from '@/contexts/AccountContext';
import { AccountInterface } from '@/models/AddressInterface';

type AccountDetailsProps = {};

const AccountDetails = ({}: AccountDetailsProps) => {
	const { data } = useSession();
	const { email, name } = data?.user || {};

	const [details, setDetails] = useState<AccountInterface>({
		name: name || '',
		email: email || '',
		cpf: '',
		rg: '',
		sexo: '',
		dataNascimento: '',
		telefone: '',
		telefoneAdicional: '',
	});

	const { updateAccountData } = useAccountContext(); // Utilize o contexto de conta

	const [changePasswordModal, setChangePasswordModal] = useState(false);
	const openChangePasswordModal = () => setChangePasswordModal(true);
	const handleCloseChangePasswordModal = () => setChangePasswordModal(false);

	useEffect(() => {
		setDetails(prev => ({
			...prev,
			name: name || prev.name,
			email: email || prev.email,
		}));
	}, [name, email]);

	const handleInputChange = (field: string, value: string) => {
		setDetails(prev => ({ ...prev, [field]: value }));
	};

	const handleSaveChanges = async () => {
		// Chame a função de atualização do contexto
		await updateAccountData(details);
	};

	return (
		<>
			<Dialog open={changePasswordModal} onClose={handleCloseChangePasswordModal}>
				<DialogTitle>Alterar Senha</DialogTitle>
				<DialogContent>
					<TextField fullWidth required label="Senha antiga" />
					<TextField fullWidth required label="Nova senha" />
					<TextField fullWidth required label="Confirmar nova senha" />
					<Button color="success" disableElevation fullWidth variant="contained">
						<Done />
						Salvar
					</Button>
				</DialogContent>
			</Dialog>
			<MuiContainer>
				<Grid container spacing={2}>
					<Grid item xs={12}>
						<TextField fullWidth required disabled value={details.name} label="Nome Completo" />
					</Grid>
					<Grid item xs={12}>
						<TextField fullWidth disabled value={details.email} label="E-mail" />
					</Grid>
					<Grid item xs={6}>
						<TextField fullWidth required value={details.cpf} onChange={e => handleInputChange('cpf', e.target.value)} label="CPF" />
					</Grid>
					<Grid item xs={6}>
						<TextField fullWidth required value={details.rg} onChange={e => handleInputChange('rg', e.target.value)} label="RG" />
					</Grid>
					<Grid item xs={6}>
						<TextField fullWidth required value={details.sexo} onChange={e => handleInputChange('sexo', e.target.value)} label="Sexo" />
					</Grid>
					<Grid item xs={6}>
						<TextField
							fullWidth
							required
							value={details.dataNascimento}
							onChange={e => handleInputChange('dataNascimento', e.target.value)}
							label="Data de Nascimento"
						/>
					</Grid>
					<Grid item xs={6}>
						<TextField
							fullWidth
							required
							value={details.telefone}
							onChange={e => handleInputChange('telefone', e.target.value)}
							label="Telefone"
						/>
					</Grid>
					<Grid item xs={6}>
						<TextField
							fullWidth
							required
							value={details.telefoneAdicional}
							onChange={e => handleInputChange('telefoneAdicional', e.target.value)}
							label="Telefone Adicional"
						/>
					</Grid>
					<Grid item xs={12} display="flex" justifyContent="center">
						<Button onClick={openChangePasswordModal} disableElevation variant="text">
							Alterar Senha
						</Button>
					</Grid>
					<Grid item xs={12}>
						<Button onClick={handleSaveChanges} color="success" disableElevation fullWidth variant="contained">
							<Done />
							Salvar Alterações
						</Button>
					</Grid>
				</Grid>
			</MuiContainer>
		</>
	);
};

export default AccountDetails;
