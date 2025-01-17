import { Close, SearchOutlined } from '@mui/icons-material';
import { MuiBox, MuiBoxSearch, MuiBoxtitle, MuiButtonSearch, MuiDrawer, MuiIconButton, MuiTextFieldSearch, MuiTypograpyhy } from './style';
import { InputAdornment } from '@mui/material';

type DrawerSearchProps = {
	open: boolean;
	onClose: () => void;
};

const DrawerSearch = ({ open, onClose }: DrawerSearchProps) => {
	return (
		<MuiDrawer anchor="top" open={open} title="Cart" onClose={onClose}>
			<MuiBoxtitle>
				<MuiBox>
					<MuiTypograpyhy variant="subtitle2">Pesquisar em Loja</MuiTypograpyhy>
				</MuiBox>
				<MuiIconButton onClick={onClose}>
					<Close />
				</MuiIconButton>
			</MuiBoxtitle>
			<MuiBoxSearch>
				<MuiTextFieldSearch
					InputProps={{
						startAdornment: (
							<InputAdornment position="start">
								<SearchOutlined />
							</InputAdornment>
						),
					}}
					fullWidth
					placeholder="Tênis, camisetas, etc."
					variant="outlined"
				/>
				<MuiButtonSearch variant="contained" disableElevation>
					Pesquisar
				</MuiButtonSearch>
			</MuiBoxSearch>
		</MuiDrawer>
	);
};

export default DrawerSearch;
