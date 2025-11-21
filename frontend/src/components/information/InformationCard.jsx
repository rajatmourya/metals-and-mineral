import React, { useEffect, useRef } from 'react';
import { Button, TextField, Paper, Typography, Box, InputAdornment, OutlinedInput, Divider, Grid, IconButton, Container, Fab, Popover, List, ListItem, ListItemText, Zoom, Tooltip, Slider } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import information from '../../images/information.png'
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import Highlighter from "react-highlight-words";
import select_dropdown_first from '../../images/select_field_information.gif'
import data_not_found from '../../images/data_not_found_information.gif'
import { debounce } from 'lodash';
import axios from 'axios';
import { API_URL } from '../api/apiURL';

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
            background: '#b8d1fc',
            borderRadius: '10px',
            '&:hover': {
                background: '#005BFF',
            },
        },
    },
    searchInput: {
        width: '100%',
        maxWidth: '100%',
        borderRadius: '50px',
    },
    roundedInput: {
        borderRadius: 20,
        '& fieldset': {
            borderRadius: 20,
        },
    },
    searchInputContainer: {
        display: 'flex',
        justifyContent: 'center',
    },
}));

const theme = createTheme({
    palette: {
        primary: {
            main: '#005BFF',
        }
    }
});


export default function InformationCard({ handleBookChange, selectedBook, selectedDrug, selectedCategory, selectedOption, setSelectedOption, onRef, drugDetails, headerValue }) {

    const classes = useStyles();

    const [data, setData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResultInfo, setSearchResultInfo] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [fontSize, setFontSize] = useState(17);

    const [editMode, setEditMode] = useState(false);
    const [updatedValues, setUpdatedValues] = useState(data[currentIndex]);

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
        onRef(containerRef);
    }, [onRef]);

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

    const debouncedPerformSearch = debounce(performSearch, 300);

    useEffect(() => {
        debouncedPerformSearch();
    }, [searchTerm, data, currentIndex, debouncedPerformSearch]);

    const [anchorEl, setAnchorEl] = React.useState(null);
    const options = ["Summary", "General", "Processes", "Therapeutics", "Others"];

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popover' : undefined;

    const fields = {
        'General': ['Page_Number', 'Shloka_Number', 'Class', 'Etymology', 'Synonyms', 'Types', 'Mythological_Origin', 'Occurence', 'Appearance', 'Selection_Criteria'],
        'Processes': ['Shodhana', 'Dhanyabhraka', 'Marakagana', 'Marana', 'Bhasma_Tests', 'Amrutikarana', 'Lohitikarana', 'Satvapatana', 'Satvashodhana', 'Satvamarana', 'Satvamrudukarana', 'Druti'],
        'Therapeutics': ['Rasa', 'Vipaka', 'Virya', 'Guna', 'Karma', 'Action_On_Doshas', 'Action_On_Diseases', 'Other_Uses', 'Dose', 'Anupana', 'Therapeutic_Action_of_Satva', 'Pathya', 'Apathya'],
        'Others': ['Effects_of_Raw_Drug_Use', 'Toxic_Effects', 'Antidote']
    };

    // const handleOptionSelect = (option) => {
    //     setSelectedOption(option);
    //     const filteredData = drugDetails.map(item => {
    //         let result = {};
    //         (fields[option] || Object.keys(item)).forEach(field => result[field] = item[field]);
    //         return result;
    //     });
    //     setData(filteredData);
    //     handleClose();
    //     containerRef.current.scrollTop = 0;
    // };

    const handleOptionSelect = (option) => {
        setSelectedOption(option);

        const filteredData = drugDetails.map(item => {
            let result = {};
            (fields[option] || Object.keys(item)).forEach(field => {
                result[field] = item[field] || 'N/A';
            });
            return result;
        });

        setData(filteredData);
        handleClose();
        if (containerRef.current) containerRef.current.scrollTop = 0;
    };

    useEffect(() => {
        if (data.length > 0 && data[currentIndex]) {
            setUpdatedValues(data[currentIndex]);
        }
    }, [data, currentIndex]);


    const handleSlider = (event, value) => {
        setFontSize(value)
    }

    const handleEditToggle = () => {
        setEditMode(!editMode);
    };

    const handleChange = (key, value) => {
        setUpdatedValues(prev => ({ ...prev, [key]: value }));
    };

    // const handleSubmit = () => {
    //     const dataToUpdate = {
    //         Drug_Name: typeof selectedDrug === 'string' ? selectedDrug : selectedDrug.Drug_Name,
    //         BookEnglish: selectedBook,
    //         ...updatedValues,
    //     };
    //     axios
    //         .put(`${API_URL}/information/updateDrugInfo`, dataToUpdate)
    //         .then(response => {
    //             const updatedData = response.data.data[0];
    //             console.log("Updated drug data: ", updatedData);
    //             setData(prevData => {
    //                 return prevData.map(item => {
    //                     if (item.Drug_Name === updatedData.Drug_Name) {
    //                         return { ...item, ...updatedData };
    //                     }
    //                     return item;
    //                 });
    //             });
    //             setUpdatedValues({});
    //             setEditMode(false);
    //         })
    //         .catch(error => {
    //             console.error('Error updating drug info:', error);
    //         });
    // };

    const categoryMap = {
        Drugs: { endpoint: "updateDrugInfo", nameField: "Drug_Name" },
        Yantra: { endpoint: "updateYantraInfo", nameField: "Yantra_Name" },
        Puta: { endpoint: "updatePutaInfo", nameField: "Puta_Name" },
        Musha: { endpoint: "updateMushaInfo", nameField: "Musha_Name" },
        Koshthi: { endpoint: "updateKoshthiInfo", nameField: "Koshthi_Name" },
    };

    const handleSubmit = () => {
        const selectedCat = categoryMap[selectedCategory];
        if (!selectedCat) {
            console.error("Invalid category selected");
            return;
        }

        const dataToUpdate = {
            [selectedCat.nameField]: typeof selectedDrug === "string" ? selectedDrug : selectedDrug[selectedCat.nameField],
            BookEnglish: selectedBook,
            ...updatedValues,
        };

        axios
            .put(`${API_URL}/information/${selectedCat.endpoint}`, dataToUpdate)
            .then((response) => {
                const updatedData = response.data.data[0];
                console.log(`Updated ${selectedCategory} data: `, updatedData);
                setData((prevData) =>
                    prevData.map((item) =>
                        item[selectedCat.nameField] === updatedData[selectedCat.nameField] ? { ...item, ...updatedData } : item
                    )
                );
                setUpdatedValues({});
                setEditMode(false);
            })
            .catch((error) => {
                console.error(`Error updating ${selectedCategory} info:`, error);
            });
    };


    return (
        <ThemeProvider theme={theme}>
            <Paper className={classes.container} sx={{ borderRadius: '30px', boxShadow: '0px 1px 10px rgba(108, 159, 255, 0.5)' }} elevation={5}>
                {
                    data && data.length > 0 ?
                        (
                            data === 'Data not found' ? (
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
                                                            {selectedOption}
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
                                                                <img width={'25px'} src={information} alt="modern_info" />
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
                                                                <SearchIcon sx={{ color: '#005BFF' }} />
                                                            </Box>
                                                        </InputAdornment>

                                                    }
                                                    sx={{ marginTop: '1px', borderRadius: '50px' }}
                                                />
                                            </Box>
                                        </Grid>

                                        {/* <Grid item xs={12} sm={2.5} sx={{ display: 'flex', justifyContent: 'flex-end' }}>

                                            <Button variant="contained" color="primary" onClick={handleEditToggle}>
                                                {editMode ? 'Cancel' : 'Edit'}
                                            </Button>
                                            {editMode && (
                                                <Button variant="contained" color="success" onClick={handleSubmit} sx={{ ml: 1 }}>
                                                    Submit
                                                </Button>
                                            )}

                                            {
                                                selectedCategory === 'Drugs' && (
                                                    <Box sx={{ '& > :not(style)': { m: 0 } }}>
                                                        <Tooltip
                                                            title="Options"
                                                            TransitionComponent={Zoom}
                                                            placement="top"
                                                            arrow
                                                        >
                                                            <Fab color='primary' size="small" aria-label="add" onClick={handleClick}>
                                                                <TuneRoundedIcon sx={{ color: 'white' }} />
                                                            </Fab>
                                                        </Tooltip>
                                                        <Popover
                                                            id={id}
                                                            open={Boolean(anchorEl)}
                                                            anchorEl={anchorEl}
                                                            onClose={handleClose}
                                                            anchorOrigin={{
                                                                vertical: 'bottom',
                                                                horizontal: 'right',
                                                            }}
                                                            transformOrigin={{
                                                                vertical: 'top',
                                                                horizontal: 'right',
                                                            }}
                                                            TransitionComponent={Zoom}
                                                            transitionDuration={{ enter: 300, exit: 300 }}
                                                            PaperProps={{
                                                                style: {
                                                                    borderRadius: 20,
                                                                    boxShadow: '0px 1px 25px 2px rgba(0, 0, 0, 0.3)',
                                                                },
                                                            }}
                                                        >
                                                            <List>
                                                                {options.map((option, index) => (
                                                                    <ListItem
                                                                        button
                                                                        key={index}
                                                                        onClick={() => handleOptionSelect(option)}
                                                                        sx={{ paddingY: 0.5, backgroundColor: option === selectedOption ? '#dce8fc' : 'inherit' }}
                                                                    >
                                                                        <ListItemText primary={option} />
                                                                    </ListItem>
                                                                ))}
                                                            </List>
                                                        </Popover>
                                                    </Box>
                                                )
                                            }
                                                
                                        </Grid> */}

                                        <Grid item xs={12} sm={2.5} sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1 }}>
                                            {/* Edit Button */}
                                            <Button
                                                variant="outlined"
                                                color="primary"
                                                size="medium"
                                                sx={{ borderRadius: '20px', textTransform: 'none', paddingX: 2 }}
                                                onClick={handleEditToggle}
                                            >
                                                {editMode ? 'Cancel' : 'Edit'}
                                            </Button>

                                            {/* Submit Button (Shown only in edit mode) */}
                                            {editMode && (
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    size="medium"
                                                    sx={{ borderRadius: '20px', textTransform: 'none', paddingX: 2 }}
                                                    onClick={handleSubmit}
                                                >
                                                    Submit
                                                </Button>
                                            )}

                                            {/* Options Button (Only shown when category is 'Drugs') */}
                                            {selectedCategory === 'Drugs' && (
                                                <Tooltip title="Options" TransitionComponent={Zoom} placement="top" arrow>
                                                    <Fab
                                                        color="primary"
                                                        size="small"
                                                        sx={{
                                                            minWidth: 36,
                                                            height: 36,
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                            borderRadius: '50%'
                                                        }}
                                                        aria-label="add"
                                                        onClick={handleClick}
                                                    >
                                                        <TuneRoundedIcon sx={{ color: 'white', fontSize: 20 }} />
                                                    </Fab>
                                                </Tooltip>
                                            )}

                                            {/* Popover for Options */}
                                            <Popover
                                                id={id}
                                                open={Boolean(anchorEl)}
                                                anchorEl={anchorEl}
                                                onClose={handleClose}
                                                anchorOrigin={{
                                                    vertical: 'bottom',
                                                    horizontal: 'right',
                                                }}
                                                transformOrigin={{
                                                    vertical: 'top',
                                                    horizontal: 'right',
                                                }}
                                                TransitionComponent={Zoom}
                                                transitionDuration={{ enter: 300, exit: 300 }}
                                                PaperProps={{
                                                    style: {
                                                        borderRadius: 20,
                                                        boxShadow: '0px 1px 25px 2px rgba(0, 0, 0, 0.3)',
                                                    },
                                                }}
                                            >
                                                <List>
                                                    {options.map((option, index) => (
                                                        <ListItem
                                                            button
                                                            key={index}
                                                            onClick={() => handleOptionSelect(option)}
                                                            sx={{ paddingY: 0.5, backgroundColor: option === selectedOption ? '#dce8fc' : 'inherit' }}
                                                        >
                                                            <ListItemText primary={option} />
                                                        </ListItem>
                                                    ))}
                                                </List>
                                            </Popover>
                                        </Grid>
                                    </Grid>

                                    <Box className={classes.containerBox} ref={containerRef}>
                                        <Typography fontStyle={'oblique'} color={'#005BFF'} textAlign={'center'} variant="inherit" fontWeight={'medium'}>
                                            {`Concise Information - ${headerValue}`}
                                        </Typography>
                                        {/* {Object.keys(data[currentIndex]).map((key, i) => (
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
                                        ))} */}

                                        <Box>
                                            {Object.keys(data[currentIndex]).map((key, i) => (
                                                <Box key={i}>
                                                    <Grid container spacing={2} alignItems="center">
                                                        <Grid item xs={3}>
                                                            <Typography fontSize={fontSize} color={'GrayText'} fontWeight={'medium'} fontStyle={'oblique'}>
                                                                {key.replace(/_/g, ' ')}
                                                            </Typography>
                                                        </Grid>
                                                        <Grid item xs={9}>
                                                            {editMode ? (
                                                                <TextField
                                                                    fullWidth
                                                                    variant="outlined"
                                                                    size="small"
                                                                    multiline
                                                                    minRows={3}
                                                                    maxRows={10}
                                                                    value={updatedValues[key] || ''}
                                                                    onChange={(e) => handleChange(key, e.target.value)}
                                                                    sx={{
                                                                        whiteSpace: "pre-wrap",
                                                                        '& .MuiInputBase-input': {
                                                                            fontSize: `${fontSize}px`,
                                                                        },
                                                                    }}
                                                                />
                                                            ) : (
                                                                <Typography
                                                                    sx={{
                                                                        borderLeft: '1.8px solid #ECEFF1',
                                                                        paddingLeft: 1,
                                                                        whiteSpace: "pre-wrap",
                                                                    }}
                                                                    fontSize={fontSize}
                                                                    align="justify"
                                                                    fontStyle="oblique"
                                                                    fontWeight="normal"
                                                                >
                                                                    {typeof data[currentIndex][key] === 'string' ? (
                                                                        data[currentIndex][key].split('\r\n').map((line, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <Highlighter
                                                                                    searchWords={[searchTerm]}
                                                                                    autoEscape
                                                                                    textToHighlight={line}
                                                                                    highlightStyle={{ fontWeight: 'bold', backgroundColor: 'transparent' }}
                                                                                />
                                                                                <br />
                                                                            </React.Fragment>
                                                                        ))
                                                                    ) : (
                                                                        <Highlighter
                                                                            searchWords={[searchTerm]}
                                                                            autoEscape
                                                                            textToHighlight={data[currentIndex][key]?.toString() || ''}
                                                                            highlightStyle={{ fontWeight: 'bold', backgroundColor: 'transparent' }}
                                                                        />
                                                                    )}
                                                                </Typography>
                                                            )}
                                                        </Grid>
                                                    </Grid>
                                                    <Box mb={0.5} mt={0.5}>
                                                        <Divider />
                                                    </Box>
                                                </Box>
                                            ))}
                                        </Box>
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
