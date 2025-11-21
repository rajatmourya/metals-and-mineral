import { Card, Container, Grid, TextField, createTheme, ThemeProvider, Autocomplete, Typography, Box, Badge, InputAdornment } from '@mui/material'
import React, { useEffect } from 'react'
import { useState } from 'react';
import GlossaryCard from './GlossaryCard';
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';
import { API_URL } from '../api/apiURL'


const theme = createTheme({
    palette: {
        primary: {
            main: '#00c0f0',
        }
    }
});


export const Glossary = () => {

    const [words, setWords] = useState([]);
    const [selectedWord, setSelectedWord] = useState(null);
    const [wordDetails, setWordDetails] = useState(null);
    const [isAlphabetVisible, setIsAlphabetVisible] = useState(false);
    const [isSeachVisible, setIsSeachVisible] = useState(false);
    const [selectedAlphabet, setSelectedAlphabet] = useState(null);
    const [isDefinitionSearch, setIsDefinitionSearch] = useState(false);
    const [badgeNoData, setBadgeNoData] = useState(null)
    const [searchText, setSearchText] = useState('');
    const [isCategorySelected, setIsCategorySelected] = useState(false);

    const [options] = useState(
        [
            { label: 'Definition Search', value: '1' },
            { label: 'Alphabatical Search', value: '2' },
            { label: 'Full Text Search', value: '3' },
        ]
    );

    const alphabets = Array.from({ length: 26 }, (_, index) => String.fromCharCode(65 + index));

    useEffect(() => {
        if (isDefinitionSearch) {
            fetchWordsForDefinitionSearch();
        }
    }, [isDefinitionSearch]);

    const fetchWordsForDefinitionSearch = async () => {
        try {
            const response = await axios.get(`${API_URL}/glossary/getAllWords`);
            const uniqueWords = [...new Set(response.data.data)];
            setWords(uniqueWords);
        } catch (error) {
            console.error('Error fetching words:', error);
        }
    };

    const handleSearchTypeChange = (event, value) => {
        setIsCategorySelected(!!value);
        setWords([])
        setWordDetails(null)
        setBadgeNoData(null)
        setSelectedWord(null)
        setSelectedAlphabet(null)
        setIsAlphabetVisible(value && value.label === 'Alphabatical Search');
        setIsDefinitionSearch(value && value.label === 'Definition Search');
        setIsSeachVisible(value && value.label === 'Full Text Search');
        if (value && value.label !== 'Definition Search') {
            setIsDefinitionSearch(false);
            setWords([])
        }
    };

    const isOptionEqualToValue = (option, value) => {
        if (!value) {
            return false;
        }
        return option.label === value.label && option.value === value.value;
    };

    const handleAlphabetChange = async (event, value) => {
        if (value == null) {
            setWords([])
            setBadgeNoData(null)
            setWordDetails(null)
            setSelectedWord(null)
        }
        setSelectedAlphabet(value && value.toUpperCase());
        if (value) {
            try {
                const response = await axios.post(`${API_URL}/glossary/getWordsByAlphabet`, { alphabet: value });
                if (response.status === 200) {
                    const uniqueWords = [...new Set(response.data.data)];
                    setWords(uniqueWords);
                    setBadgeNoData(null)
                }
            } catch (error) {
                if (error.response.status === 404) {
                    setWords([])
                    setBadgeNoData('No Data')
                    setSelectedWord(null)
                    setWordDetails(null)
                }
                console.error('Error fetching words by alphabet:', error);
            }
        }
    };

    const handleInputChange = (event) => {
        const input = event.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase();
        event.target.value = input.slice(0, 1);
    };

    const handleWordChange = async (event, value) => {
        setSelectedWord(value);
        if (value) {
            try {
                const response = await axios.post(`${API_URL}/glossary/getDetailsByWord`, { definition: value });
                setWordDetails(response.data.data);
            } catch (error) {
                console.error('Error fetching word details:', error);
            }
        } else {
            setWordDetails(null);
        }
    };

    const performSearch = async () => {
        if (searchText) {
            try {
                const response = await axios.post(`${API_URL}/glossary/fullTextSearch`, { searchText: searchText });
                if (response.status === 200) {
                    const uniqueWords = [...new Set(response.data.data)];
                    setWords(uniqueWords);
                    setBadgeNoData(null)
                }
            } catch (error) {
                if (error.response.status === 404) {
                    setWords([])
                    setSelectedWord(null)
                    setWordDetails(null)
                    setBadgeNoData('No Data')
                }
                console.error('Error fetching words by alphabet:', error);
            }
        }
    };

    const handleSearchClick = async () => {
        performSearch();
        setWordDetails(null);
    };

    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    };

    const handleChange = (event) => {
        setSearchText(event.target.value);
        setWords([])
        if (event.target.value === '') {
            setSelectedWord(null)
            setWordDetails(null)
            setBadgeNoData(null)
        }
    };


    return (
        <div>
            <ThemeProvider theme={theme}>
                <Container
                    maxWidth="xl"
                    style={{ marginTop: "3vh" }}
                >
                    <Card
                        sx={{
                            padding: '3vh',
                            paddingTop: '3vh',
                            borderRadius: '30px',
                            // minHeight: '400px',
                            // display: 'flex',
                            // flexDirection: 'column'
                        }}
                        elevation={10}
                    >
                        <Typography
                            // className={classes.trackingInExpand}
                            variant="h5"
                            align="center"
                            color={'primary'}
                            sx={{ textAlign: "center" }}
                            gutterBottom
                            mb={3}
                            fontWeight={'normal'}
                            letterSpacing={4}
                        >
                            GLOSSARY
                        </Typography>

                        <Grid container spacing={2} sx={{ justifyContent: 'center' }}>
                            <Grid item xs={12} sm={2.4}>
                                <Autocomplete
                                    disablePortal
                                    id="search-type"
                                    options={options}
                                    fullWidth
                                    onChange={handleSearchTypeChange}
                                    isOptionEqualToValue={isOptionEqualToValue}
                                    renderInput={(params) =>
                                        <TextField
                                            {...params}
                                            size='small'
                                            label="Search Type"
                                            placeholder='Search Type'
                                            fullWidth
                                        />
                                    }
                                />
                            </Grid>

                            {
                                isSeachVisible && (
                                    <Grid item xs={12} sm={2.4}>
                                        <TextField
                                            size='small'
                                            label="Search Text"
                                            placeholder='Search Text'
                                            variant="outlined"
                                            fullWidth
                                            value={searchText}
                                            onChange={handleChange}
                                            onKeyPress={handleKeyPress}
                                            InputProps={{
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <SearchIcon
                                                            onClick={handleSearchClick}
                                                            color='primary'
                                                            sx={{ cursor: 'pointer' }}
                                                        />
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />
                                    </Grid>
                                )
                            }

                            {
                                isAlphabetVisible && (
                                    <Grid item xs={12} sm={2.4}>
                                        <Autocomplete
                                            disablePortal
                                            id="alphabet-selector"
                                            options={alphabets}
                                            value={selectedAlphabet}
                                            onChange={handleAlphabetChange}
                                            fullWidth
                                            renderInput={(params) =>
                                                <TextField
                                                    {...params}
                                                    size='small'
                                                    label="Select Alphabet"
                                                    placeholder='Select Alphabet'
                                                    fullWidth
                                                    inputProps={{
                                                        ...params.inputProps,
                                                        maxLength: 1,
                                                        onInput: handleInputChange,
                                                    }}
                                                />
                                            }
                                        />
                                    </Grid>
                                )
                            }

                            {
                                isCategorySelected && (
                                    <Grid item xs={12} sm={2.4}>
                                        <Badge badgeContent={badgeNoData ? badgeNoData : words.length} max={10000} color="primary" style={{ width: '100%' }}>
                                            <Autocomplete
                                                fullWidth
                                                disablePortal
                                                id="combo-box-demo"
                                                options={words}
                                                value={selectedWord}
                                                onChange={handleWordChange}
                                                renderInput={(params) => (
                                                    <TextField
                                                        fullWidth
                                                        {...params}
                                                        size='small'
                                                        label="Words"
                                                        placeholder='Words'
                                                    />
                                                )}
                                            />
                                        </Badge>
                                    </Grid>
                                )
                            }
                        </Grid>

                        <Box sx={{ marginTop: '3.5vh', visibility: 'visible' }}>
                            <GlossaryCard
                                wordDetails={wordDetails}
                                searchText={searchText}
                            />
                        </Box>

                    </Card>
                </Container>
            </ThemeProvider>
        </div>
    )
}