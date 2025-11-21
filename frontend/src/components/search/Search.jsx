import { Card, Container, Grid, TextField, createTheme, ThemeProvider, Autocomplete, Typography, Box, Badge, FormControl, InputLabel, Select, MenuItem, Snackbar, Alert } from '@mui/material'
import React, { useEffect } from 'react';
import { useState } from 'react';
import { API_URL } from '../api/apiURL';
import axios from 'axios';
import SearchCard from './SearchCard';
import { makeStyles } from '@mui/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#02c23a',
        }
    }
});

const useStyles = makeStyles({
    '@keyframes swirl-in-fwd': {
        '0%': {
            transform: 'rotate(-540deg) scale(0)',
            opacity: 0,
        },
        '100%': {
            transform: 'rotate(0) scale(1)',
            opacity: 1,
        },
    },
    swirlInFwd: {
        animation: '$swirl-in-fwd 1s ease-out both',
    },
    '@keyframes trackingInExpand': {
        '0%': {
            letterSpacing: '-0.5em',
            opacity: 0,
        },
        '40%': {
            opacity: 0.6,
        },
        '100%': {
            opacity: 1,
        },
    },
    trackingInExpand: {
        animation: '$trackingInExpand 1.5s cubic-bezier(0.215, 0.610, 0.355, 1.000) both',
    },
    '@keyframes slideInBlurredBottom': {
        '0%': {
            transform: 'translateY(1000px) scaleY(2.5) scaleX(0.2)',
            transformOrigin: '50% 100%',
            filter: 'blur(40px)',
            opacity: 0,
        },
        '100%': {
            transform: 'translateY(0) scaleY(1) scaleX(1)',
            transformOrigin: '50% 50%',
            filter: 'blur(0)',
            opacity: 1,
        },
    },
    slideInBlurredBottom: {
        animation: '$slideInBlurredBottom 1s cubic-bezier(0.230, 1.000, 0.320, 1.000) both',
    },
    '@keyframes slideInBlurredRight': {
        '0%': {
            transform: 'translateX(1000px) scaleX(2.5) scaleY(0.2)',
            transformOrigin: '0% 50%',
            filter: 'blur(40px)',
            opacity: 0,
        },
        '100%': {
            transform: 'translateX(0) scaleY(1) scaleX(1)',
            transformOrigin: '50% 50%',
            filter: 'blur(0)',
            opacity: 1,
        },
    },
    slideInBlurredRight: {
        animation: '$slideInBlurredRight 0.6s cubic-bezier(0.230, 1.000, 0.320, 1.000) both',
    },
});

export const Search = () => {

    const classes = useStyles();

    const [drugList, setDrugList] = useState([]);
    const [fieldList, setFieldList] = useState([]);
    const [selectedField, setSelectedField] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedDrug, setSelectedDrug] = useState(null);
    const [drugDetails, setDrugDetails] = useState([]);
    const [labelNPlaceholder, setLabelNPlaceHonder] = useState('')
    const [selectedLanguage, setSelectedLanguage] = useState('Sanskrit');
    const [headerValue, setHeaderValue] = useState('')
    const [isCategorySelected, setIsCategorySelected] = useState(false);

    const [bookList, setBookList] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);

    const [selectedOption, setSelectedOption] = useState('Summary');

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
        setSelectedBook(null);
        setSelectedField(null);
        setIsCategorySelected(!!value);

        if (value && (value.label === 'Drugs' || value.label === 'Yantra' || value.label === 'Puta' || value.label === 'Musha' || value.label === 'Koshthi')) {
            setSelectedCategory(value.label);
        } else {
            setSelectedCategory('')
        }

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

    const drugNameMapping = {
        // puta
        "Bh¡¸·a Pu¶a": "bhāṇḍa puṭa",
        "Bh£dhara Pu¶a": "bhūdhara puṭa",
        "Candra Pu¶a": "candra puṭa",
        "Dh¡nyar¡¿i Pu¶a": "dhānyarāśi puṭa",
        "Gaja Pu¶a": "gaja puṭa",
        "Gobara Pu¶a": "gobara puṭa",
        "Kapota Pu¶a": "kapota puṭa",
        "Kukku¶a Pu¶a": "kukkuta puṭa",
        "L¡vaka Pu¶a": "lāvaka puṭa",
        "Laghu Pu¶a": "laghu puṭa",
        "Mah¡ Pu¶a": "mahā puṭa",
        "Pu¶a yantra": "puṭa yantra",
        "S£rya Pu¶a": "sūrya puṭa",
        "V¡luk¡ Pu¶a": "vāluka puṭa",
        "Var¡ha Pu¶a": "varāha puṭa",
        // yantra
        "AdhaÅp¡tana Yantra": "adhaḥpatana yantra",
        "Antar¡lika Yantra": "antarālika yantra",
        "Baka Yantra": "baka yantra",
        "Bhairava Yantra": "bhairava yantra",
        "Bhasma Yantra": "bhasma yantra",
        "Bh£dhara Yantra": "bhūdhara yantra",
        "B¡Àpasvedana Yantra": "bāṣpasvedana yantra",
        "Cakra Yantra": "cakra yantra",
        "Cipi¶a Yantra": "cipiṭa yantra",
        "C¡lan¢ Yantra": "calanī yantra",
        "Darvik¡ Yantra": "darvikā yantra",
        "Deva Yantra": "deva yantra",
        "Dh£pa Yantra": "dhūpa yantra",
        "Disintegreter Machine": "vighaṭana yantra (Disintegrator Machine)",
        "Dol¡ Yantra": "ḍolā yantra",
        "Drier": "ḍrāyar (Drier)",
        "D¢pik¡ Yantra": "dīpikā yantra",
        "Edgerunner": "eḍgaranara (Edgerunner)",
        "Endrunner": "eṇḍaranara (Endrunner)",
        "GandhapiÀ¶aka Yantra": "gandhapiṣṭaka yantra",
        "Garbha Yantra": "garbha yantra",
        "Garbhas¡ra Yantra": "garbhasāra yantra",
        "Gaur¢ Yantra": "gaurī yantra",
        "Ga´g¡s¡gara Yantra": "gaṅgāsāgara yantra",
        "Gha¶a Yantra": "ghaṭa yantra",
        "Gh¡¸ik¡ Yantra": "ghaṇikā yantra",
        "Granulating Machine": "dānedāra nirmāṇa yantra (Granulating Machine)",
        "Grasta Yantra": "grasta yantra",
        "Guhya Yantra": "guhya yantra",
        "Hansap¡ka Yantra": "haṁsapāka yantra",
        "Hi´gulak¤À¶¢ Vidy¡dhara Yantra": "hiṅgulakṛṣṭi vidyādhara yantra",
        "IÀ¶ik¡ Yantra": "iṣṭikā yantra",
        "Jala Yantra": "jala yantra",
        "Jalah¡ri Yantra": "jalaharī yantra",
        "Jalak£rma Yantra": "jalakūrma yantra",
        "Jyot¢ Yantra": "jyoti yantra",
        "J¡ra¸¡ Yantra": "jāraṇa yantra",
        "Kacchapa Yantra": "kacchapa yantra",
        "Kanduka Yantra": "kanduka yantra",
        "Kavac¢ Yantra": "kavaci yantra",
        "Khalacari Yantra": "khalacārī yantra",
        "Khalva Yantra": "khalva yantra",
        "Khalvasudh¡di Yantra": "khalvasudhādi yantra",
        "Khavalabhi (Valabh¢) Yantra": "khalavābhi (valabhi) yantra",
        "Khecara Yantra": "khecara yantra",
        "Kinnara Yantra": "kinnara yantra",
        "Kru¸¡kara Yantra": "kṛṇākara yantra",
        "Ksh¡ras¤i¶¢ Yantra": "kṣārasruti yantra",
        "Ku¸·aka Yantra": "kuṇḍaka yantra",
        "K¡p¡li Yantra": "kapālī yantra",
        "K£p¢ Yantra": "kūpī yantra",
        "K£pik¡ Yantra": "kūpikā yantra",
        "Lava¸a Yantra": "lavaṇa yantra",
        "Micropulvariser": "māikropalvarāizar (Micropulveriser)",
        "M£salod£l£khala Yantra": "musalodulūkhal yantra",
        "M¤ida´ga Yantra": "mṛdaṅga yantra",
        "M¤ittik¡ Pi¶hara Yantra": "mṛttikā piṭhāra yantra",
        "Niga·a Yantra": "nigaḍa yantra",
        "N¡bhi Yantra": "nābhi yantra",
        "N¡gam¡y£ra Yantra": "nāgamayūra yantra",
        "N¡lik¡ Yantra": "nālikā yantra",
        "N¡lik¡·amaru Yantra": "nālikadamaru yantra",
        "N¡·ik¡ Yantra": "nāḍikā yantra",
        "Ointment Making Machine": "uṅgada nirmāṇa yantra (Ointment Making Machine)",
        "Oven": "agnikuṁbha (Oven)",
        "P¡lik¡ Yantra": "pālikā yantra",
        "P¡t¡la Yantra": "pātāla yantra",
        "Palabhal¢ Yantra": "palabhali yantra",
        "Param¡nanda M£rt¢ Yantra": "paramānanda mūrti yantra",
        "Pu¶a Yantra": "puṭa yantra",
        "Pulvariser": "palvarāizar (Pulveriser)",
        "Raµjaka Yantra": "rañjaka yantra",
        "S¡dhya Yantra": "sādhya yantra",
        "S¡ra¸¡ Yantra": "śaraṇa yantra",
        "Saikata Yantra": "saikata yantra",
        "Siddhas¡ra Yantra": "siddhasāra yantra",
        "Som¡nala Yantra": "somanāla yantra",
        "Stana Yantra": "stana yantra",
        "Sthalak£rma Yantra": "sthalakūrma yantra",
        "Sth¡l¢ Yantra": "sthālī yantra",
        "Svarasa Yantra": "svarasa yantra",
        "Svedan¢ Yantra": "svedanī yantra",
        "Tabletting Machine": "golaka nirmāṇa yantra (Tabletting Machine)",
        "Talap¡tana Yantra": "tālapatana yantra",
        "Tapta Khalva": "tapta khalva",
        "Tejo Yantra": "tejo yantra",
        "Tiryakp¡tana Yantra": "tirya kpatan yantra",
        "Tul¡ Yantra": "tulā yantra",
        "T¡pik¡ Yantra": "tāpikā yantra",
        "Ul£khala Yantra": "ulūkhal yantra",
        "Urdhvanalik¡ Yantra": "ūrdhvanālikā yantra",
        "Urdhvap¡tana Yantra": "ūrdhvapatana yantra",
        "UÀ¸a Yantra": "ūṣṇa yantra",
        "Vaka Yantra": "vāka yantra",
        "Valabh¢ Yantra": "valabhi yantra",
        "Vidy¡dhara Yantra": "vidyādhara yantra",
        //musha
        "Andha M£À¡": "andha mūṣā",
        "Bhasma M£À¡": "bhasma mūṣā",
        "Bi·a M£À¡": "biḍa mūṣā",
        "D¢rgha M£À¡": "dīrgha mūṣā",
        "Garbha M£À¡": "garbha mūṣā",
        "Gola M£À¡": "gola mūṣā",
        "Gostan¢ M£À¡": "gostanī mūṣā",
        "G¡ra M£À¡": "gāra mūṣā",
        "J¡ra¸¡ M£À¡": "jāraṇa mūṣā",
        "Mah¡ M£À¡": "mahāmūṣā",
        "Malla M£À¡": "malla mūṣā",
        "MaµjuÀa M£À¡": "mañjūṣā mūṣā",
        "Ma¸·£ka M£À¡": "maṇḍūka mūṣā",
        "Modern Crucible": "ādhunika kuṁbha (Modern Crucible)",
        "Musala M£À¡": "musala mūṣā",
        "M£sala M£À¡": "musala mūṣā",
        "Pakva M£À¡": "pakva mūṣā",
        "Prak¡¿a M£À¡": "prakāśa mūṣā",
        "R£pya M£À¡": "rūpya mūṣā",
        "Sarva¿uddh¢kar¢ M£À¡": "sarvaśuddhikarī mūṣā",
        "S¡m¡nya M£À¡": "sāmānya mūṣā",
        "Vajra M£À¡": "vajra mūṣā",
        "Vajradr¡va¸¢ M£À¡": "vajradrāvaṇī mūṣā",
        "Vara M£À¡": "vara mūṣā",
        "Var¸a M£À¡": "varṇa mūṣā",
        "V¤int¡ka M£À¡": "vṛntaka mūṣā",
        "Yoga M£À¡": "yoga mūṣā",
        "áukla¿uddhikar¢ M£À¡": "śuklaśuddhikarī mūṣā",
        "áuÀka M£À¡": "śuṣka mūṣā",
        //koshthi
        "A´g¡ra KoÀ¶hi": "aṅgāra koṣṭhī",
        "áodhan¡rtha Bhr¡À¶r¢": "śodhanārtha bhrāṣṭri",
        "G¡ra KoÀ¶hi": "gāra koṣṭhī",
        "KoÀ¶hi Yantra": "koṣṭhī yantra",
        "Kv¡thakar¢ Bhr¡À¶r¢": "kvāthakārī bhrāṣṭri",
        "P¡t¡la KoÀ¶hi": "pātāla koṣṭhī",
        "Sarv¡rthakar¢ Bhr¡À¶r¢": "sarvārthakārī bhrāṣṭri",
        "Tiryakpradhamana KoÀ¶hi": "tirya kpradhamaṇa koṣṭhī"
    };

    const fetchBookList = async (drugName) => {
        try {
            let url;
            if (selectedCategory === 'Drugs') {
                url = `${API_URL}/search/getBookNamesByDrugName`;
            } else if (selectedCategory === 'Yantra') {
                url = `${API_URL}/search/getBookNamesByYantraName`;
            } else if (selectedCategory === 'Puta') {
                url = `${API_URL}/search/getBookNamesByPutaName`;
            } else if (selectedCategory === 'Musha') {
                url = `${API_URL}/search/getBookNamesByMushaName`;
            } else if (selectedCategory === 'Koshthi') {
                url = `${API_URL}/search/getBookNamesByKoshthiName`;
            }
            const response = await axios.post(url, {
                Field_Name: selectedField,
                Drug_Name: drugName
            });
            const bookListData = response.data.data;
            setBookList(bookListData);
        } catch (error) {
            setDrugDetails(error.response.data.message)
        }
    };

    const handleDrugChange = async (event, value) => {
        setSelectedOption('Summary')
        setSelectedDrug(value);
        setSelectedBook(null)
        if (value) {
            const drugName = typeof value === 'string' ? value : value.Drug_Name;
            setHeaderValue(drugName);
            try {
                await fetchBookList(drugName);
            } catch (error) {
                setDrugDetails(error.response.data.message)
            }
        } else {
            setBookList([]);
            setDrugDetails([]);
        }
        setDrugDetails([])
    };

    // const handleDrugChange = async (event, value) => {
    //     setSelectedOption("Summary");
    //     setSelectedDrug(value);
    //     setSelectedBook(null);

    //     if (value) {
    //         const drugName = typeof value === "string" ? value : value.Drug_Name;
    //         const mappedDrugName = drugNameMapping[drugName] || drugName;

    //         setHeaderValue(mappedDrugName);

    //         try {
    //             await fetchBookList(drugName);
    //         } catch (error) {
    //             setDrugDetails(error.response?.data?.message || "Error fetching data");
    //         }
    //     } else {
    //         setBookList([]);
    //         setDrugDetails([]);
    //         setHeaderValue("");
    //     }
    // };

    const [containerRef, setContainerRef] = useState(null);

    const handleBookChange = async (event, value) => {
        setSelectedOption('Summary')
        setSelectedBook(value);
        if (value) {
            try {
                let url;
                if (selectedCategory === 'Drugs') {
                    url = `${API_URL}/information/getDrugInfoByBookName`;
                } else if (selectedCategory === 'Yantra') {
                    url = `${API_URL}/information/getYantraInfoByBookName`;
                } else if (selectedCategory === 'Puta') {
                    url = `${API_URL}/information/getPutaInfoByBookName`;
                } else if (selectedCategory === 'Musha') {
                    url = `${API_URL}/information/getMushaInfoByBookName`;
                } else if (selectedCategory === 'Koshthi') {
                    url = `${API_URL}/information/getKoshthiInfoByBookName`;
                }
                const response = await axios.post(url, {
                    Drug_Name: selectedDrug.Drug_Name,
                    BookEnglish: value
                });
                const data = response.data.data;
                setDrugDetails(data);
                if (containerRef && containerRef.current) {
                    containerRef.current.scrollTop = 0;
                }
            } catch (error) {
                setDrugDetails(error.response.data.message)
            }
        } else {
            setDrugDetails([]);
        }
    };

    const handleLanguageChange = (event) => {
        setSelectedLanguage(event.target.value);
    };

    const [open, setOpen] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
    };

    const fetchDrugList = async (fieldName) => {
        try {
            let url;
            url = `${API_URL}/search/getCategoryListByFieldName`;
            const response = await axios.post(url, {
                category: selectedCategory,
                FieldName: fieldName
            });
            const listData = response.data.data;
            setDrugList(listData);
        } catch (error) {
            setErrorMessage(`Error fetching ${selectedCategory} list`);
            setOpen(true);
        }
    };

    const handleFieldChange = async (event, value) => {
        setSelectedDrug(null)
        setSelectedBook(null)
        setSelectedField(value);
        if (value) {
            try {
                await fetchDrugList(value);
            } catch (error) {
                setErrorMessage(`Error fetching ${selectedCategory} list`);
                setOpen(true);
            }
        } else {
            setBookList([]);
            setDrugDetails([]);
        }
        setDrugDetails([])
    };

    const fetchFieldList = async (category) => {
        try {
            let url;
            url = `${API_URL}/search/getFieldNamesByCategory`;
            const response = await axios.post(url, { category: category });
            const data = response.data.data;
            setFieldList(data);
        } catch (error) {
            setErrorMessage(`Error fetching ${category} list`);
            setOpen(true);
        }
    };

    useEffect(() => {
        if (selectedCategory) {
            fetchFieldList(selectedCategory);
        }
    }, [selectedCategory]);


    return (
        <div>
            <ThemeProvider theme={theme}>
                <Container maxWidth="xl" style={{ marginTop: "3vh" }}>
                    <Card
                        sx={{
                            padding: '3vh',
                            paddingTop: '3vh',
                            borderRadius: '30px',
                        }}
                        elevation={10}
                        className="scale-in-center"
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
                            SEARCH
                        </Typography>

                        <Grid container spacing={2} justifyContent={'center'}>

                            <Grid item xs={12} sm={2.4}>
                                <Autocomplete
                                    // className={classes.slideInBlurredBottom}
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
                                        <Badge
                                            // className={classes.slideInBlurredRight}
                                            badgeContent={<span style={{ color: 'white' }}>{fieldList.length}</span>}
                                            max={10000}
                                            color="primary"
                                            style={{ width: '100%' }}
                                        >
                                            <Autocomplete
                                                id="combo-box-demo"
                                                options={fieldList}
                                                fullWidth
                                                value={selectedField}
                                                onChange={handleFieldChange}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        size='small'
                                                        label="Select Field Name"
                                                        placeholder="Select Field Name"
                                                        fullWidth
                                                    />
                                                )}
                                            />
                                        </Badge>
                                    </Grid>
                                )
                            }

                            {
                                isCategorySelected && (
                                    <>
                                        <Grid item xs={12} sm={2.4}>
                                            <FormControl fullWidth>
                                                <InputLabel id="demo-simple-select-label">Select Language</InputLabel>
                                                <Select
                                                    // className={classes.slideInBlurredRight}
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
                                    </>
                                )
                            }

                            {
                                selectedField && (
                                    <Grid item xs={12} sm={2.4}>
                                        <Badge
                                            // className={classes.slideInBlurredRight} 
                                            badgeContent={<span style={{ color: 'white' }}>{drugList.length}</span>} max={10000} color="primary" style={{ width: '100%' }}>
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

                                            {/* <Autocomplete
                                                id="combo-box-demo"
                                                options={drugList}
                                                fullWidth
                                                value={selectedDrug}
                                                onChange={handleDrugChange}
                                                getOptionLabel={(option) =>
                                                    selectedLanguage === "English"
                                                        ? option.English
                                                        : drugNameMapping[option.Drug_Name] || option.Drug_Name
                                                }
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        size="small"
                                                        label={labelNPlaceholder}
                                                        placeholder={labelNPlaceholder}
                                                        fullWidth
                                                    />
                                                )}
                                            /> */}
                                        </Badge>
                                    </Grid>
                                )
                            }

                            {
                                selectedDrug && (
                                    <Grid item xs={12} sm={2.4}>
                                        <Badge
                                            // className={classes.slideInBlurredRight}
                                            badgeContent={<span style={{ color: 'white' }}>{bookList.length}</span>} max={10000} color="primary" style={{ width: '100%' }}>
                                            <Autocomplete
                                                id="combo-box-demo"
                                                options={bookList}
                                                fullWidth
                                                value={selectedBook}
                                                onChange={handleBookChange}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        size='small'
                                                        label='Select Book'
                                                        placeholder='Select Book'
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
                            <SearchCard
                                selectedCategory={selectedCategory}
                                selectedOption={selectedOption}
                                setSelectedOption={setSelectedOption}
                                onRef={setContainerRef}
                                drugDetails={drugDetails}
                                headerValue={headerValue}
                            />
                        </Box>

                    </Card>
                </Container>
            </ThemeProvider>
        </div>
    );
};
