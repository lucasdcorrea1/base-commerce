import React, { useState } from 'react';

import { ButtonFacebook, ButtonGoogle, ButtonLogin, MuiBox, MuiDialog } from './style';
import * as MenuContext from '@/contexts/Header/HeaderContext';

import { Box, Button, DialogContent, Divider, TextField, Typography, useTheme } from '@mui/material';
import { useRouter } from 'next/router';
import { useStoreTheme } from '@/themes/default/Provider/ThemeProvider';
import { FacebookRounded, Google } from '@mui/icons-material';

type ModalLoginProps = {
	open: boolean;
	onClose: () => void;
};

const ModalLogin = ({ open, onClose }: ModalLoginProps) => {
	const theme = useTheme();
	const { toggleTheme } = useStoreTheme();
	const router = useRouter();

	const handleClose = () => {
		// setAnchorEl(null);
		// setCurrentSubmenu([]);
	};

	return (
		<MuiDialog open={open} onClose={onClose} fullWidth maxWidth="xs">
			<DialogContent>
				<Typography variant="h5" textAlign="center" fontWeight={700}>
					Faça login e aproveite as ofertas
				</Typography>
				<MuiBox>
					<TextField size="small" fullWidth label="Email" placeholder="Digite o seu e-mail" variant="outlined" />
					<TextField size="small" fullWidth label="Senha" placeholder="Digite o sua senha" variant="outlined" />
					<ButtonLogin disableElevation variant="contained">
						Entrar
					</ButtonLogin>
				</MuiBox>
				<Divider>
					<Typography variant="subtitle2" fontWeight={200}>
						ou
					</Typography>
				</Divider>
				<MuiBox>
					<ButtonFacebook disableElevation variant="contained">
						<FacebookRounded fontSize="small" />
						Entrar com Facebook
					</ButtonFacebook>
					<ButtonGoogle disableElevation variant="contained">
						<Google fontSize="small" />
						Entrar com Google
					</ButtonGoogle>
				</MuiBox>
				<Divider />
				<MuiBox>
					<Typography variant="subtitle2" fontWeight={400}>
						Não tem uma conta?
						<Button onClick={() => router.push('/cadastro')} color="primary">
							Cadastre-se
						</Button>
					</Typography>
					<Typography variant="subtitle2" fontWeight={400}>
						Esqueceu sua senha?
						<Button onClick={() => router.push('/cadastro')} color="primary">
							Recuperar
						</Button>
					</Typography>
				</MuiBox>
			</DialogContent>
		</MuiDialog>
	);
};

export default ModalLogin;
