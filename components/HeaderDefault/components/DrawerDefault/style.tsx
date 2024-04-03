import { Accordion, AccordionDetails, AccordionSummary, Drawer, Paper, Typography } from '@mui/material';
import styled from 'styled-components';
import css from 'styled-jsx/css';
export const MuiPaper = styled(Paper)``;
export const MuiDrawer = styled(Drawer)``;

export const MuiAccordion = styled(Accordion).attrs({ disableGutters: true, elevation: 0 })`
	&:before {
		display: none;
	}
`;

export const MuiAccordionSummary = styled(({ expanded, ...rest }: any) => <AccordionSummary {...rest} />)`
	${({ expanded }) =>
		expanded &&
		css`
			& .MuiAccordionSummary-content {
				& p {
					font-weight: bold;
				}
				margin: 0;
			}
		`}

	& .MuiAccordionSummary-content {
		margin: 0;
	}

	&.Mui-expanded {
		& .MuiTypography-root {
			font-weight: bold;
		}
	}

	& .MuiAccordionSummary-expandIconWrapper.Mui-expanded {
		transform: rotate(90deg);
	}

	&& {
		min-height: 38px;
	}
`;

export const MuiAccordionDetails = styled(AccordionDetails)``;
export const MuiTypographyFinalItem = styled.p`
	font-weight: 100;
	cursor: pointer;
	padding: 0 16px;
	margin: 4px 0 0 0;
	color: rgba(0, 0, 0, 0.8);
	height: 38px;
	align-items: center;
	display: flex;
`;
