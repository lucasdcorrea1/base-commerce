import { Accordion, AccordionDetails, AccordionSummary, Box, Button, IconButton, Typography } from '@mui/material';
import MuiContainer from '../../../shared/MuiContainer';
import { styled } from '@mui/material/styles';

export const TitleFilter = styled(Typography)`
	padding: 12px 0;
	display: flex;
	font-weight: 800;
	align-items: center;
	justify-content: space-between;
`;

export const MuiContainerBody = styled(MuiContainer)`
	&& {
		padding: 0;
	}
`;

export const MuiAccordion = styled(Accordion)``;
export const MuiAccordionSummary = styled(AccordionSummary)`
	& .MuiAccordionSummary-expandIconWrapper.Mui-expanded {
		transform: rotate(90deg);
	}
`;

export const MuiAccordionDetails = styled(AccordionDetails)`
	margin-left: 16px;
	font-weight: 400;
	font-size: 14px;
`;

export const MuiTypography = styled(Typography)``;

export const MuiButton = styled(Button)``;

export const MuiBoxClose = styled(Box)`
	width: 100%;
	display: flex;
	justify-content: end;
`;

export const MuiIconButton = styled(IconButton)`
	border: 1.5px solid rgba(0, 0, 0, 0.5);
	border-radius: 50%;
	width: 40px;
	height: 40px;
	display: flex;
	margin: 5px;
`;
