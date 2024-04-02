import { Button, Card } from '@mui/material';
import styled from 'styled-components';

const ButtonTest = styled(Button)`
	&& {
		background-color: blue;
	}
`;
const MuiButton = (props: any) => {
	return <ButtonTest {...props}>aa</ButtonTest>;
};

export default MuiButton;
