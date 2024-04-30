import React from 'react';

import { ButtonFacebook, ButtonGoogle, ButtonLogin, MuiBox, MuiDialog } from './style';

import { Button, DialogContent, Divider, TextField, Typography, useTheme } from '@mui/material';
import { useRouter } from 'next/router';
import { FacebookRounded, Google } from '@mui/icons-material';
import { signIn } from 'next-auth/react';
import { useHeaderContext } from '@/contexts/HeaderContext';

type ModalLoginProps = {
	open: boolean;
	callbackUrl?: string;
	onClose: () => void;
};

const ModalLogin = ({ open, onClose, callbackUrl }: ModalLoginProps) => {
	const { loginModalCallbackUrl, handleSetLoginModal } = useHeaderContext();
	const router = useRouter();

	const handleFacebookLogin = () => {
		// signIn('facebook', { callbackUrl: 'http://localhost:3000' });
	};
	const handleGoogleLogin = () => {
		signIn('google', { callbackUrl: loginModalCallbackUrl ?? '/' });
		handleSetLoginModal(null, false);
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
					<ButtonLogin disabled disableElevation variant="contained">
						Entrar
					</ButtonLogin>
				</MuiBox>
				<Divider>
					<Typography variant="subtitle2" fontWeight={200}>
						ou
					</Typography>
				</Divider>
				<MuiBox>
					<ButtonGoogle onClick={handleGoogleLogin} disableElevation variant="contained">
						<Google fontSize="small" />
						Entrar com Google
					</ButtonGoogle>
					<ButtonFacebook disabled onClick={handleFacebookLogin} disableElevation variant="contained">
						<FacebookRounded fontSize="small" />
						Entrar com Facebook
					</ButtonFacebook>
				</MuiBox>
				<Divider />
				<MuiBox>
					<Typography variant="subtitle2" fontWeight={400}>
						Não tem uma conta?
						<Button disabled onClick={() => router.push('/cadastro')} color="primary">
							Cadastre-se
						</Button>
					</Typography>
					<Typography variant="subtitle2" fontWeight={400}>
						Esqueceu sua senha?
						<Button disabled onClick={() => router.push('/cadastro')} color="primary">
							Recuperar
						</Button>
					</Typography>
				</MuiBox>
			</DialogContent>
		</MuiDialog>
	);
};

export default ModalLogin;
