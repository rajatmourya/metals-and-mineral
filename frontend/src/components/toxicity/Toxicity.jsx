import { Card, Container, Grid, TextField, createTheme, ThemeProvider, Autocomplete, Typography, Box, Badge, FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import React, { useEffect } from 'react'
import { useState } from 'react';
import { API_URL } from '../api/apiURL';
import axios from 'axios';
import ToxicityCard from './ToxicityCard'

const theme = createTheme({
    palette: {
        primary: {
            main: '#FF8827',
        }
    }
});


export const Toxicity = () => {

    const [drugList, setDrugList] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isDrugs, setIsDrugs] = useState(false);
    const [selectedDrug, setSelectedDrug] = useState(null);
    const [drugDetails, setDrugDetails] = useState([]);
    const [criteria, setCriteria] = useState({});
    const [labelNPlaceholder, setLabelNPlaceHonder] = useState('')
    const [selectedLanguage, setSelectedLanguage] = useState('Sanskrit');
    const [headerValue, setHeaderValue] = useState('')
    const [isCategorySelected, setIsCategorySelected] = useState(false);

    const [options] = useState(
        [
            { label: 'Yantra', value: '1' },
            { label: 'Puta', value: '2' },
            { label: 'Musha', value: '3' },
            { label: 'Koshthi', value: '4' },
            { label: 'Drugs', value: '5' },
        ]
    );

    const handleCategoryChange = (event, value) => {
        setDrugList([]);
        setDrugDetails([]);
        setSelectedDrug(null);
        setIsCategorySelected(!!value);
        setIsDrugs(value && value.label === 'Drugs');

        const categoryToPlaceholder = {
            Drugs: 'Select Drug Name',
            Yantra: 'Select Yantra Name',
            Puta: 'Select Puta Name',
            Musha: 'Select Musha Name',
            Koshthi: 'Select Koshthi Name',
        };

        setLabelNPlaceHonder(categoryToPlaceholder[value?.label] || '');
    };

    const isOptionEqualToValue = (option, value) => {
        if (!value) {
            return false;
        }
        return option.label === value.label && option.value === value.value;
    };

    const fetchDrugsList = async () => {
        try {
            const response = await axios.get(`${API_URL}/moderninfo/getAllDrugNames`);
            const drugListData = response.data.data;
            setDrugList(drugListData);
        } catch (error) {
            console.error('Error fetching drugs list:', error);
        }
    };

    const handleDrugChange = async (event, value) => {
        setSelectedDrug(value);
        if (value) {
            const drugName = typeof value === 'string' ? value : value.Drug_Name;
            setHeaderValue(drugName);
            try {
                const responseDetails = await axios.post(`${API_URL}/toxicity/getDrugInfoByDrugName`, { Drug_Name: drugName });
                setDrugDetails(responseDetails.data.data);
                const responseCriteria = await axios.post(`${API_URL}/toxicity/getDrugCriteria`, { Drug_Name: drugName, Book: "1000" });
                setCriteria(responseCriteria.data.data);
            } catch (error) {
                console.error('Error fetching details:', error);
                setDrugDetails(error.response.data.message)
                setCriteria(error.response.data.message);
            }
        } else {
            setDrugDetails([]);
            setCriteria({});
        }
    };

    const handleLanguageChange = (event) => {
        setSelectedLanguage(event.target.value);
    };

    useEffect(() => {
        if (isDrugs) {
            fetchDrugsList();
        }
    }, [isDrugs]);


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
                            TOXICITY
                        </Typography>

                        <Grid container spacing={2} justifyContent={'center'}>
                            <Grid item xs={12} sm={2.4}>
                                <Autocomplete
                                    disablePortal
                                    id="combo-box-demo"
                                    options={options}
                                    fullWidth
                                    onChange={handleCategoryChange}
                                    isOptionEqualToValue={isOptionEqualToValue}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            size='small'
                                            label="Select Category"
                                            placeholder='Select'
                                            fullWidth
                                        />
                                    )}
                                />
                            </Grid>

                            {
                                isCategorySelected && (
                                    <Grid item xs={12} sm={2.4}>
                                        <FormControl fullWidth>
                                            <InputLabel id="demo-simple-select-label">Select Language</InputLabel>
                                            <Select
                                                size='small'
                                                labelId="demo-simple-select-label"
                                                id="demo-simple-select"
                                                value={selectedLanguage}
                                                label="Select Language"
                                                onChange={handleLanguageChange}
                                            >
                                                <MenuItem value="Sanskrit">Sanskrit</MenuItem>
                                                <MenuItem value="English">English</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                )
                            }

                            {
                                isCategorySelected && (
                                    <Grid item xs={12} sm={2.4}>
                                        <Badge badgeContent={drugList.length} max={10000} color="primary" style={{ width: '100%' }}>
                                            <Autocomplete
                                                id="combo-box-demo"
                                                options={drugList}
                                                fullWidth
                                                value={selectedDrug}
                                                onChange={handleDrugChange}
                                                getOptionLabel={(option) => selectedLanguage === 'English' ? option.English : option.Drug_Name}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        size='small'
                                                        label={labelNPlaceholder}
                                                        placeholder={labelNPlaceholder}
                                                        fullWidth
                                                    />
                                                )}
                                            />
                                        </Badge>
                                    </Grid>
                                )
                            }
                        </Grid>

                        <Box sx={{ marginTop: '3.5vh', visibility: 'visible' }}>
                            <ToxicityCard
                                selectedDrug={selectedDrug}
                                drugDetails={drugDetails}
                                criteria={criteria}
                                headerValue={headerValue}
                            />
                        </Box>

                    </Card>
                </Container>
            </ThemeProvider>
        </div>
    );
};
