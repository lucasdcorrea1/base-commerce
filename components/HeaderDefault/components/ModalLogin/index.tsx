import React, { useState } from 'react';
import { Button, DialogContent, Divider, TextField, Typography, Box } from '@mui/material';
import { MuiDialog } from './style';
import { signIn } from 'next-auth/react';
import { api } from '@/service/api/Api';
import { useGlobalContext } from '@/contexts/GlobalContext';

type ModalLoginProps = {
	open: boolean;
	onClose: () => void;
};

const ModalLogin = ({ open, onClose }: ModalLoginProps) => {
	const [currentPage, setCurrentPage] = useState<'login' | 'register'>('login');
	const { setLoading, showAlert } = useGlobalContext();
	// States para armazenar os dados dos formulários
	const [loginForm, setLoginForm] = useState({ email: '', password: '' });
	const [registerForm, setRegisterForm] = useState({
		name: '',
		telefone: '',
		email: '',
		cpfCnpj: '',
		password: '',
	});

	// Handlers para input
	const handleInputChange = (form: 'login' | 'register', field: string, value: string) => {
		if (form === 'login') {
			setLoginForm(prev => ({ ...prev, [field]: value }));
		} else {
			setRegisterForm(prev => ({ ...prev, [field]: value }));
		}
	};

	// Função de login
	const handleLogin = async () => {
		try {
			setLoading(true);
			const loginResult = await signIn('credentials', {
				email: loginForm.email,
				password: loginForm.password,
				redirect: false, // Evita redirecionamento automático
			});

			setLoading(false);

			if (loginResult?.status !== 200) {
				showAlert('Erro ao efetuar login', 'error');
				return;
			}

			showAlert('Seja bem vindo(a)', 'success');
			onClose(); // Fecha a modal após login bem-sucedido
		} catch (error) {
			console.error('Erro ao efetuar login:', error);
		}
	};

	// Função de registro e login automático após registro
	const handleRegister = async () => {
		try {
			const response = await api.post('/user', {
				...registerForm,
			});

			if (!response) {
				throw new Error('Erro ao registrar usuário');
			}

			// Após registro, realiza login automático
			setLoading(true);
			const loginResult = await signIn('credentials', {
				email: registerForm.email,
				password: registerForm.password,
				redirect: false, // Evita redirecionamento automático
			});

			if (!loginResult || loginResult.error) {
				throw new Error('Erro ao efetuar login após registro');
			}

			setLoading(false);
			console.log('Usuário registrado e autenticado com sucesso!');
			onClose(); // Fecha a modal após registro e login bem-sucedidos
		} catch (error) {
			console.error('Erro ao registrar e autenticar usuário:', error);
		}
	};

	return (
		<MuiDialog open={open} onClose={onClose} fullWidth maxWidth="xs">
			{currentPage === 'login' && (
				<DialogContent>
					<Typography variant="h5" textAlign="center" fontWeight={700}>
						Faça login e aproveite as ofertas
					</Typography>
					<Box display="flex" flexDirection="column" mt={2} gap={2}>
						<TextField
							size="small"
							fullWidth
							label="Email"
							variant="outlined"
							value={loginForm.email}
							onChange={e => handleInputChange('login', 'email', e.target.value)}
						/>
						<TextField
							size="small"
							fullWidth
							label="Senha"
							type="password"
							variant="outlined"
							value={loginForm.password}
							onChange={e => handleInputChange('login', 'password', e.target.value)}
						/>
						<Button fullWidth variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleLogin}>
							Entrar
						</Button>
					</Box>
					<Divider sx={{ my: 2 }} />
					<Typography variant="subtitle2" textAlign="center">
						Não tem uma conta?{' '}
						<Button onClick={() => setCurrentPage('register')} color="primary">
							Cadastre-se
						</Button>
					</Typography>
				</DialogContent>
			)}
			{currentPage === 'register' && (
				<DialogContent>
					<Typography variant="h5" textAlign="center" fontWeight={700}>
						Cadastre-se e aproveite as ofertas
					</Typography>
					<Box display="flex" flexDirection="column" mt={2} gap={2}>
						<TextField
							size="small"
							fullWidth
							label="Nome"
							value={registerForm.name}
							onChange={e => handleInputChange('register', 'name', e.target.value)}
						/>
						<TextField
							size="small"
							fullWidth
							label="Telefone"
							value={registerForm.telefone}
							onChange={e => handleInputChange('register', 'telefone', e.target.value)}
						/>
						<TextField
							size="small"
							fullWidth
							label="Email"
							value={registerForm.email}
							onChange={e => handleInputChange('register', 'email', e.target.value)}
						/>
						<TextField
							size="small"
							fullWidth
							label="CPF"
							value={registerForm.cpfCnpj}
							onChange={e => handleInputChange('register', 'cpfCnpj', e.target.value)}
						/>
						<TextField
							size="small"
							fullWidth
							label="Senha"
							type="password"
							value={registerForm.password}
							onChange={e => handleInputChange('register', 'password', e.target.value)}
						/>
						<Button fullWidth variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleRegister}>
							Registrar
						</Button>
					</Box>
					<Divider sx={{ my: 2 }} />
					<Typography variant="subtitle2" textAlign="center">
						Já tem uma conta?{' '}
						<Button onClick={() => setCurrentPage('login')} color="primary">
							Faça login
						</Button>
					</Typography>
				</DialogContent>
			)}
		</MuiDialog>
	);
};

export default ModalLogin;
