import { styled, alpha } from '@mui/material/styles';
import {AppBar,Box,Toolbar,Typography,InputBase} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import {useDispatch} from 'react-redux';
import FavouriteButton from '../SelectorComponent';
import {debounce} from 'lodash';
import {getMovies,getMoviesOnSearch} from '../../api/movies';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('sm')]: {
  width: '16ch',
},
  },
}));

export default function Navbar() {
  
  const dispatch=useDispatch();

  const OnSearchChange= debounce ((e)=>{
    let value=e.target.value;
    value?.trim().length>0?dispatch(getMoviesOnSearch(value)):dispatch(getMovies());
  },500);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          {/* movie vault text */}
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ display: { xs: 'block', sm: 'block' }, fontSize: '1rem' }}
          >
            Movie Vault
          </Typography>

          {/* movie search */}
          <Search >
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ 'aria-label': 'search'}}
              onChange={OnSearchChange}
            />
          </Search>

          {/* favourite component */}
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: 'flex' } }}>
            <FavouriteButton/>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
