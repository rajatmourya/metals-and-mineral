import { Card, Container, Grid, TextField, createTheme, ThemeProvider, Autocomplete, Typography, Box, Badge, InputAdornment, Snackbar, Alert } from '@mui/material'
import React, { useEffect } from 'react'
import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';
import { API_URL } from '../api/apiURL'
import { PhotographImage } from './PhotographImage';

const theme = createTheme({
    palette: {
        primary: {
            main: '#fc5d19',
        }
    }
});


export const Photograph = () => {

    const [itemData, setItemData] = useState([])
    const [isCategorySelected, setIsCategorySelected] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [labelNPlaceholder, setLabelNPlaceHonder] = useState('')
    const [open, setOpen] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const [selectedDrug, setSelectedDrug] = useState(null);

    const [selectedImage, setSelectedImage] = React.useState(0);

    const [options] = useState(
        [
            { label: 'Yantra', value: '1' },
            { label: 'Puta', value: '2' },
            { label: 'Musha', value: '3' },
            { label: 'Koshthi', value: '4' },
            { label: 'Drugs', value: '5' },
        ]
    );

    const isOptionEqualToValue = (option, value) => {
        if (!value) {
            return false;
        }
        return option.label === value.label && option.value === value.value;
    };

    const handleCategoryChange = (event, value) => {
        setSelectedDrug(null)
        setItemData([])
        setSelectedImage(0)
        setIsCategorySelected(!!value);
        if (value && (value.label === 'Drugs' || value.label === 'Yantra' || value.label === 'Puta' || value.label === 'Musha' || value.label === 'Koshthi')) {
            setSelectedCategory(value.label);
        } else {
            setSelectedCategory('')
        }
        const categoryToPlaceholder = {
            Drugs: 'Select Drug Image',
            Yantra: 'Select Yantra Image',
            Puta: 'Select Puta Image',
            Musha: 'Select Musha Image',
            Koshthi: 'Select Koshthi Image',
        };
        setLabelNPlaceHonder(categoryToPlaceholder[value?.label] || '');
    };

    const fetchList = async (category) => {
        try {
            let url;
            if (category === 'Drugs') {
                url = `${API_URL}/photograph/getAllDrugNames`;
            } else if (category === 'Yantra') {
                url = `${API_URL}/photograph/getAllYantraNames`
            } else if (category === 'Puta') {
                url = `${API_URL}/photograph/getAllPutasNames`
            } else if (category === 'Musha') {
                url = `${API_URL}/photograph/getAllMushasNames`
            } else if (category === 'Koshthi') {
                url = `${API_URL}/photograph/getAllKoshthisNames`
            }
            const response = await axios.get(url);
            const listData = response.data.data;
            setItemData(listData);
        } catch (error) {
            setItemData(error.response.data.message)
            setErrorMessage(`Error fetching ${category} list`);
            setOpen(true);
        }
    };

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
    };

    useEffect(() => {
        if (selectedCategory) {
            fetchList(selectedCategory);
        }
    }, [selectedCategory]);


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
                            variant="h5"
                            align="center"
                            color={'primary'}
                            sx={{ textAlign: "center" }}
                            gutterBottom
                            mb={3}
                            fontWeight={'normal'}
                            letterSpacing={4}
                        >
                            PHOTOGRAPH
                        </Typography>

                        <Grid container spacing={2} sx={{ justifyContent: 'center' }}>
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
                            <Snackbar
                                open={open}
                                autoHideDuration={5000}
                                onClose={handleClose}
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                            >
                                <Alert onClose={handleClose} severity="error" sx={{ width: '100%', bgcolor: 'white', color: 'red' }}>
                                    {errorMessage}
                                </Alert>
                            </Snackbar>
                        </Grid>

                        <Box sx={{ marginTop: '3.5vh', visibility: 'visible' }}>
                            <PhotographImage
                                labelNPlaceholder={labelNPlaceholder}
                                itemData={itemData}
                                setItemData={setItemData}
                                selectedCategory={selectedCategory}
                                setSelectedImage={setSelectedImage}
                                selectedImage={selectedImage}
                                setSelectedDrug={setSelectedDrug}
                                selectedDrug={selectedDrug}
                            />
                        </Box>

                    </Card>
                </Container>
            </ThemeProvider>
        </div>
    )
}