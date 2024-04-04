import React from 'react';
import 'react-multi-carousel/lib/styles.css';
import { MuiGrid, BoxService, MuiBox, MuiPaper, ServiceDescription, ServiceTitle } from './style';
import { LocalShippingOutlined, PaymentOutlined, SecurityOutlined, ShoppingBag, ShoppingBagOutlined, WhatsApp } from '@mui/icons-material';
import MuiContainer from '../shared/MuiContainer';

const ServiceList = () => {
	return (
		<MuiContainer>
			<MuiPaper>
				<MuiGrid container>
					<MuiGrid item xs={12} md={6} lg={3}>
						<MuiBox>
							<LocalShippingOutlined fontSize="large" />
							<BoxService>
								<ServiceTitle>Frete grátis</ServiceTitle>
								<ServiceDescription>Compras acima de R$399,90</ServiceDescription>
							</BoxService>
						</MuiBox>
					</MuiGrid>
					<MuiGrid item xs={12} md={6} lg={3}>
						<MuiBox>
							<SecurityOutlined fontSize="large" />
							<BoxService>
								<ServiceTitle>Pagamento seguro</ServiceTitle>
								<ServiceDescription>Proteção HTTPS</ServiceDescription>
							</BoxService>
						</MuiBox>
					</MuiGrid>
					<MuiGrid item xs={12} md={6} lg={3}>
						<MuiBox>
							<WhatsApp fontSize="large" />
							<BoxService>
								<ServiceTitle>WhatsApp</ServiceTitle>
								<ServiceDescription>Fale com nossas atendentes</ServiceDescription>
							</BoxService>
						</MuiBox>
					</MuiGrid>
					<MuiGrid item xs={12} md={6} lg={3}>
						<MuiBox>
							<PaymentOutlined fontSize="large" />
							<BoxService>
								<ServiceTitle>Parcelamento</ServiceTitle>
								<ServiceDescription>Parcele em até 12x sem juros</ServiceDescription>
							</BoxService>
						</MuiBox>
					</MuiGrid>
				</MuiGrid>
			</MuiPaper>
		</MuiContainer>
	);
};

export default ServiceList;
