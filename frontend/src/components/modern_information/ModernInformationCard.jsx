import React, { useEffect, useRef } from 'react';
import { Paper, Card, CardContent, Typography, Box, TextField, InputAdornment, OutlinedInput, Divider, Grid, IconButton, Container, Slider } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import modern_info from '../../images/modern_info.png'
import Highlighter from "react-highlight-words";
import select_dropdown_first from '../../images/select_field.gif'
import data_not_found from '../../images/data_not_found.gif'

const globalTheme = createTheme();

const useStyles = makeStyles((theme) => ({
    container: {
        padding: globalTheme.spacing(2),
        overflow: 'hidden',
    },
    containerBox: {
        maxHeight: 320,
        minHeight: 320,
        overflow: 'auto',
        padding: globalTheme.spacing(1),
        '&::-webkit-scrollbar': {
            width: '5px',
        },
        '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
        },
        '&::-webkit-scrollbar-thumb': {
            background: '#ffccec',
            borderRadius: '10px',
            '&:hover': {
                background: '#FB6FC8',
            },
        },
    },
    searchInput: {
        width: '100%',
        maxWidth: '500px',
        borderRadius: '50px',
    },
    searchInputContainer: {
        display: 'flex',
        justifyContent: 'center',
    },
}));

const theme = createTheme({
    palette: {
        primary: {
            main: '#FB6FC8',
        }
    }
});


export default function ModernInformationCard({ drugDetails, headerValue }) {

    const classes = useStyles();

    const [data, setData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [one, setOne] = useState(false)
    const [searchResultInfo, setSearchResultInfo] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [fontSize, setFontSize] = useState(17)

    useEffect(() => {
        setData(drugDetails || []);
    }, [drugDetails]);

    const totalPages = data && data.length;

    const isFirstItem = currentIndex === 0;
    const isLastItem = currentIndex === data.length - 1;

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex === data.length - 1 ? 0 : prevIndex + 1));
        setCurrentPage((prevPage) => (prevPage === totalPages ? 1 : prevPage + 1));
    };

    const handlePrevious = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? data.length - 1 : prevIndex - 1));
        setCurrentPage((prevPage) => (prevPage === 1 ? totalPages : prevPage - 1));
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const containerRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = 0;
        }
    }, [currentIndex]);

    const performSearch = () => {
        const currentData = data[currentIndex];
        if (!currentData || !searchTerm) {
            setSearchResultInfo(false);
            return;
        }

        const lowerCaseSearchTerm = searchTerm.toLowerCase();

        const found = Object.values(currentData).some(value => {
            if (typeof value === 'string' && value.toLowerCase().includes(lowerCaseSearchTerm)) {
                return true;
            }
            return false;
        });

        setSearchResultInfo(found);
    };

    useEffect(() => {
        performSearch();
    }, [searchTerm, data, currentIndex]);

    const handleSlider = (event, value) => {
        setFontSize(value)
    }

    return (
        <ThemeProvider theme={theme}>
            <Paper className={classes.container} sx={{ borderRadius: '30px', boxShadow: '0px 1px 10px rgba(255, 134, 210, 0.5)' }} elevation={5}>
                {
                    data && data.length > 0 ?
                        (
                            data == 'Data not found' ? (
                                <Grid container spacing={2} justifyContent={'center'} alignItems={'center'} >
                                    <Grid item xs={12} sm={4}>
                                        <img style={{ width: '89%' }} src={data_not_found} alt="" />
                                    </Grid>
                                    <Grid item xs={12} sm={5}>
                                        <Container component="main" maxWidth="sm">
                                            <Typography color={'darkgray'} variant="h2" component="h1" gutterBottom>
                                                Not Found
                                            </Typography>
                                            <Typography color={'GrayText'} variant="h6" fontWeight={'normal'} fontStyle={'oblique'}>
                                                {'Data is not available'}
                                            </Typography>
                                            <Typography color={'GrayText'} variant="subtitle1" fontWeight={'normal'} fontStyle={'oblique'}>
                                                {'for selected category.'}
                                            </Typography>
                                        </Container>
                                    </Grid>
                                </Grid>
                            ) : (
                                <>
                                    <Grid container spacing={2} justifyContent={'center'}>
                                        <Grid item xs={12} sm={3} sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }} >
                                            <Grid container direction="column">
                                                <Grid item xs={12} >
                                                    <Box mb={-2}>
                                                        <Typography fontSize={14} letterSpacing={3} variant="overline" color={'GrayText'} fontWeight={'bold'} fontStyle={'oblique'}>
                                                            Summary
                                                        </Typography>
                                                    </Box>
                                                </Grid>
                                                <Grid item xs={12} >
                                                    <Slider
                                                        sx={{
                                                            width: { xs: '100%', sm: '55%' },
                                                            margin: '0 auto'
                                                        }}
                                                        size="small"
                                                        defaultValue={17}
                                                        aria-label="Small"
                                                        max={35}
                                                        min={15}
                                                        valueLabelDisplay="off"
                                                        onChange={handleSlider}
                                                    />
                                                </Grid>
                                            </Grid>
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <Box className={classes.searchInputContainer}>
                                                <OutlinedInput
                                                    className={classes.searchInput}
                                                    size='small'
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    placeholder="Search"
                                                    startAdornment={
                                                        <InputAdornment position='start'>
                                                            <Box display="flex" alignItems="center">
                                                                <img width={'25px'} src={modern_info} alt="modern_info" />
                                                                <Divider orientation="vertical" flexItem />
                                                            </Box>
                                                        </InputAdornment>
                                                    }
                                                    endAdornment={
                                                        <InputAdornment position='end'>
                                                            <Box display="flex" alignItems="center">
                                                                {
                                                                    searchTerm &&
                                                                    (
                                                                        <Typography color="text.disabled">
                                                                            {searchResultInfo ? "Found" : "Not Found"}
                                                                        </Typography>
                                                                    )
                                                                }
                                                                <Box mx={0.5}>
                                                                    <Divider orientation="vertical" flexItem />
                                                                </Box>
                                                                <SearchIcon sx={{ color: '#FB6FC8' }} />
                                                            </Box>
                                                        </InputAdornment>

                                                    }
                                                    sx={{ marginTop: '1px', borderRadius: '50px' }}
                                                />
                                            </Box>
                                        </Grid>
                                        <Grid item xs={12} sm={2.7}></Grid>
                                    </Grid>

                                    <Box className={classes.containerBox} ref={containerRef}>
                                        <Typography fontStyle={'oblique'} color={'#FB6FC8'} textAlign={'center'} variant="inherit" fontWeight={'medium'}>
                                            {`Modern Information - ${headerValue}`}
                                        </Typography>
                                        {Object.keys(data[currentIndex]).map((key, i) => (
                                            <Box key={i}>
                                                <Grid container spacing={2}>
                                                    <Grid item xs={3}>
                                                        <Typography fontSize={fontSize} variant="inherit" color={'GrayText'} fontWeight={'medium'} fontStyle={'oblique'}>
                                                            {key.replace(/_/g, ' ')}
                                                        </Typography>
                                                    </Grid>
                                                    <Grid item xs={9}>
                                                        <Typography sx={{ borderLeft: '1.8px solid #ECEFF1', paddingLeft: 1 }} fontSize={fontSize} align='justify' variant="inherit" fontStyle={'oblique'} fontWeight={'normal'} component="div">
                                                            {typeof data[currentIndex][key] === 'string' ? (
                                                                data[currentIndex][key].split('\r\n').map((line, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <Highlighter
                                                                            searchWords={[searchTerm]}
                                                                            autoEscape={true}
                                                                            textToHighlight={line}
                                                                            highlightStyle={{ fontWeight: 'bold', backgroundColor: 'transparent' }}
                                                                        />
                                                                        <br />
                                                                    </React.Fragment>
                                                                ))
                                                            ) : (
                                                                <Highlighter
                                                                    searchWords={[searchTerm]}
                                                                    autoEscape={true}
                                                                    textToHighlight={
                                                                        data[currentIndex][key]
                                                                            ? data[currentIndex][key].toString()
                                                                            : ''
                                                                    }
                                                                    highlightStyle={{ fontWeight: 'bold', backgroundColor: 'transparent' }}
                                                                />
                                                            )}
                                                        </Typography>
                                                    </Grid>
                                                </Grid>
                                                <Box mb={0.5} mt={0.5}>
                                                    <Divider />
                                                </Box>
                                            </Box>
                                        ))}
                                    </Box>

                                    <Grid container alignItems="center">
                                        <Grid item xs={4}>
                                            {isFirstItem ? (
                                                <IconButton disabled={true} />
                                            ) : (
                                                <IconButton onClick={handlePrevious}>
                                                    <NavigateBeforeIcon color='primary' sx={{ fontSize: 28 }} />
                                                </IconButton>
                                            )}
                                        </Grid>
                                        <Grid item xs={4}>
                                            {totalPages > 1 && (
                                                <Typography color={'primary'} align="center" fontWeight={'bold'}>
                                                    {currentPage} / {totalPages}
                                                </Typography>
                                            )}
                                        </Grid>
                                        <Grid item xs={4} container justifyContent="flex-end">
                                            {isLastItem ? (
                                                <IconButton disabled={true} />
                                            ) : (
                                                <IconButton onClick={() => { handleNext(); scrollToTop(); }}>
                                                    <NavigateNextIcon color='primary' sx={{ fontSize: 28 }} />
                                                </IconButton>
                                            )}
                                        </Grid>
                                    </Grid>
                                </>
                            )
                        ) : (
                            <>
                                <Grid container spacing={2} justifyContent={'center'} alignItems={'center'} >
                                    <Grid item xs={12} sm={4}>
                                        <img style={{ width: '89%' }} src={select_dropdown_first} alt="" />
                                    </Grid>
                                    <Grid item xs={12} sm={5}>
                                        <Container component="main" maxWidth="sm">
                                            <Typography color={'darkgray'} variant="h2" component="h1" gutterBottom>
                                                Select Fields
                                            </Typography>
                                            <Typography color={'GrayText'} variant="h6" fontWeight={'normal'} fontStyle={'oblique'}>
                                                {'Please fill all the above fields'}
                                            </Typography>
                                            <Typography color={'GrayText'} variant="subtitle1" fontWeight={'normal'} fontStyle={'oblique'}>
                                                {'to show the data.'}
                                            </Typography>
                                        </Container>
                                    </Grid>
                                </Grid>
                            </>
                        )
                }
            </Paper >
        </ThemeProvider >
    );
}