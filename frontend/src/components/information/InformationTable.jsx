import React, { useState } from 'react';
import { Typography, Modal, Card, CardContent, Button, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Grid, TablePagination, Chip, InputAdornment } from '@mui/material';
import Radio from '@mui/material/Radio';
import Avatar from "@mui/material/Avatar";
import CssBaseline from "@mui/material/CssBaseline";
import PersonIcon from '@mui/icons-material/Person';
import RadioGroup from '@mui/material/RadioGroup';
import Container from "@mui/material/Container";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from '@mui/material/FormControl';
import { Autocomplete } from "@mui/material";
import { makeStyles } from '@mui/styles';
import ClearIcon from '@mui/icons-material/Clear';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import SearchIcon from '@mui/icons-material/Search';
import PreviewIcon from '@mui/icons-material/Preview';
import GroupsIcon from '@mui/icons-material/Groups';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import information from '../../images/information.png'


const theme = createTheme({
    palette: {
        primary: {
            main: '#005BFF',
        }
    }
});

const useStyles = makeStyles((theme) => ({
    roundedInput: {
        borderRadius: 20,
        '& fieldset': {
            borderRadius: 20,
        },
    },
    formControl: {

        width: "100%"
    },

    whiteText: {
        color: 'white',
    },


}));


const initialData = [
    { title: "Title1", information: "Information1" },
    { title: "Title2", information: "Information2" },
    { title: "Title3", information: "Information3" },
    { title: "Title4", information: "Information4" },
    { title: "Title5", information: "Information5" },
    { title: "Title6", information: "Information6" },
    { title: "Title7", information: "Information7" },
    { title: "Title8", information: "Information8" },
    { title: "Title9", information: "Information9" },
    { title: "Title10", information: "Information10" },
    { title: "Title11", information: "Information11" },
    { title: "Title12", information: "Information12" },
    { title: "Title13", information: "Information13" },
    { title: "Title14", information: "Information14" },
    { title: "Title15", information: "Information15" },
    { title: "Title16", information: "Information16" }
];



export default function InformationTable() {

    const classes = useStyles();

    const options = [
        "Digitizer",
        "Guest",
        "Publisher",
        "Reviewer",
        "Scholar",
        "Translator",
        "User",
        "Verifier",
        "r1",
        "r2",
        "r3"
    ];

    const [selected, setSelected] = React.useState([]);

    const handleChange = (event, value) => {
        setSelected(value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        console.log({
            email: data.get("email"),
            password: data.get("password")
        });
    };

    const [data, setData] = useState(initialData);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [open, setOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    const handleClose = () => {
        setOpen(false);
    };

    const handleSearch = (event) => {
        setSearch(event.target.value);
        if (event.target.value) {
            const filteredData = initialData.filter((row) => {
                if (row.title.toLowerCase().includes(event.target.value.toLowerCase())) {
                    return row.title.toLowerCase().includes(event.target.value.toLowerCase())
                } else if (row.information.toLowerCase().includes(event.target.value.toLowerCase())) {
                    return row.information.toLowerCase().includes(event.target.value.toLowerCase())
                }
            })
            setData(filteredData);
        } else {
            setData(initialData);
        }
    };

    const handleButtonClick = (row) => {
        setSelectedRow(row);
        setOpen(true);
    }

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };


    return (
        <>
            <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <ThemeProvider theme={theme}>
                        <Grid container spacing={1} textAlign={'center'}>

                            <Grid item sm={2} textAlign={'center'}>
                                <img src={information} alt="About Us" style={{ maxWidth: '22%', height: 'auto' }} />
                            </Grid>

                            <Grid item sm={8}>
                                <TextField
                                    className={`${classes.roundedInput} `}
                                    size='small'
                                    label="Title / Information"
                                    placeholder='Search'
                                    variant="outlined"
                                    value={search}
                                    onChange={handleSearch}
                                    sx={{ width: "30vw" }}
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <SearchIcon sx={{ color: '#005BFF' }} />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </Grid>

                            <Grid item sm={2}>
                                <Autocomplete
                                    size='small'
                                    fullWidth
                                    options={["Summary", "General", "Processes", "Therapeutics", "Others"]}
                                    renderInput={(params) =>
                                        <TextField
                                            {...params}
                                            label="Option"
                                            placeholder='Select'
                                            variant="outlined"
                                            className={`${classes.roundedInput} `}
                                        />}
                                />
                            </Grid>
                        </Grid>

                        <TableContainer sx={{ marginTop: "1vh", borderRadius: '30px', boxShadow: '0px 10px 10px rgba(108, 159, 255, 0.5)' }} elevation={5} component={Paper}>
                            <Table>
                                <TableHead sx={{ backgroundColor: '#DCE4FB' }}>
                                    <TableRow>
                                        <TableCell style={{ width: '25%', borderRight: '2px solid #ECEFF1', fontWeight: 'bold', fontSize: '19px', color: 'grey' }} align="center">Title</TableCell>
                                        <TableCell style={{ width: '75%', fontWeight: 'bold', fontSize: '19px', color: 'grey' }} align="center">Information</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, id) => (
                                        <TableRow key={id}>
                                            <TableCell style={{ borderRight: '2px solid #ECEFF1' }} align="center">{row.title}</TableCell>
                                            <TableCell align="center">{row.information}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <TablePagination
                                rowsPerPageOptions={[5, 10, 25]}
                                component="div"
                                count={data.length}
                                rowsPerPage={rowsPerPage}
                                page={page}
                                onPageChange={handleChangePage}
                                onRowsPerPageChange={handleChangeRowsPerPage}
                            />
                        </TableContainer>
                    </ThemeProvider>
                </Box>
            </CardContent>
        </>
    );
}