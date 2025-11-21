import { Autocomplete, Badge, Box, Card, CardHeader, CardMedia, Container, Divider, Grid, IconButton, ImageList, ImageListItem, ImageListItemBar, InputAdornment, OutlinedInput, Paper, TextField, Tooltip, Typography, Zoom } from '@mui/material'
import React, { useState } from 'react'
import akika from '../../images/akika.jpg'
import Avatar from '@mui/material/Avatar';
import photograph from '../../images/photograph.png'
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import photograph_image from '../../images/photograph.png'
import select_dropdown_first from '../../images/select_field_photograph.gif'
import SearchIcon from '@mui/icons-material/Search';
import KeyboardDoubleArrowDownRoundedIcon from '@mui/icons-material/KeyboardDoubleArrowDownRounded';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import Carousel from 'react-material-ui-carousel';
import RotateRightIcon from '@mui/icons-material/RotateRight';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import ZoomInRoundedIcon from '@mui/icons-material/ZoomInRounded';
import ZoomOutRoundedIcon from '@mui/icons-material/ZoomOutRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import CachedRoundedIcon from '@mui/icons-material/CachedRounded';
import data_not_found from '../../images/data_not_found_photograph.gif'
import { useEffect } from 'react';

const useStyles = makeStyles((theme) => ({
    root: {
        '&::-webkit-scrollbar': {
            width: '8px',
            height: '8px'
        },
        '&::-webkit-scrollbar-track': {

            boxShadow: 'inset 0 0 6px rgba(0,0,0,0.3)',
            borderRadius: '10px',
        },
        '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.5)',
            borderRadius: '10px',
        },
    },
    container: {
        maxHeight: 320,
        minHeight: 320,
        overflow: 'auto',
        '&::-webkit-scrollbar': {
            width: '5px',
        },
        '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
        },
        '&::-webkit-scrollbar-thumb': {
            background: '#aaeafa',
            borderRadius: '10px',
            '&:hover': {
                background: '#00c0f0',
            },
        },
    },
    containerImage: {
        '&::-webkit-scrollbar': {
            width: '5px',
        },
        '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
        },
        '&::-webkit-scrollbar-thumb': {
            background: '#f5ae7f',
            borderRadius: '10px',
            '&:hover': {
                background: '#F9863A',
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
            main: '#fc5d19',
        }
    }
});


export const PhotographImage = ({
    labelNPlaceholder,
    itemData,
    setItemData,
    selectedCategory,
    setSelectedImage,
    selectedImage,
    setSelectedDrug,
    selectedDrug
}) => {

    const classes = useStyles();

    const [filteredData, setFilteredData] = useState([]);
    useEffect(() => {
        setFilteredData(itemData);
    }, [itemData]);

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

    const [headerValue, setHeaderValue] = useState('')

    const [scale, setScale] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [index, setIndex] = useState()

    const handleZoomIn = () => {
        setScale(prevScale => prevScale + 0.1);
    };

    const handleZoomOut = () => {
        setScale(prevScale => prevScale - 0.1);
    };

    const handleRotate = () => {
        setRotation(prevRotation => prevRotation + 90);
    };

    const handleReset = () => {
        setScale(1)
        setRotation(0)
    }

    function Item(props) {
        return (
            <>
                <Grid container mb={1.8} spacing={2}>
                    <Grid item xs={12} sm={9.4} alignContent={'center'}>
                        <Grid item xs={12} sm={8.6} alignContent={'center'}>
                            <Typography letterSpacing={1} color={'primary'} variant="h6" fontWeight={'medium'} style={{ lineHeight: '1' }}>
                                {props.item.Drug_Name}
                                {/* {drugNameMapping[props.item.Drug_Name] || props.item.Drug_Name} */}
                            </Typography>
                            <Typography letterSpacing={2} color={'GrayText'} fontStyle={'oblique'} variant="inherit" fontWeight={'normal'} style={{ lineHeight: '1' }}>
                                (Category - {selectedCategory})
                            </Typography>
                        </Grid>
                    </Grid>

                    <Grid item xs={12} sm={2.6} justifyContent={'flex-end'} >
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                border: '1px solid',
                                borderColor: 'divider',
                                borderRadius: 2,
                                bgcolor: 'background.paper',
                                color: 'text.secondary',
                                '& svg': {
                                    m: 1,
                                },
                            }}
                        >
                            <Tooltip TransitionComponent={Zoom} arrow title="Zoom In" placement='top' >
                                <ZoomInRoundedIcon sx={{ cursor: 'pointer', zIndex: "10" }} color='primary' onClick={handleZoomIn} />
                            </Tooltip>
                            <Tooltip TransitionComponent={Zoom} arrow title="Zoom Out" placement='top' >
                                <ZoomOutRoundedIcon sx={{ cursor: 'pointer', zIndex: "10" }} color='primary' onClick={handleZoomOut} />
                            </Tooltip>
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <Tooltip TransitionComponent={Zoom} arrow title="Reset" placement='top' >
                                <CachedRoundedIcon sx={{ cursor: 'pointer', zIndex: "10" }} color='primary' onClick={handleReset} />
                            </Tooltip>
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <Tooltip TransitionComponent={Zoom} arrow title="Rotate" placement='top' >
                                <RefreshRoundedIcon sx={{ cursor: 'pointer', zIndex: "10" }} color='primary' onClick={handleRotate} />
                            </Tooltip>
                        </Box>
                    </Grid>
                </Grid>
                <Box
                    className={classes.containerImage}
                    sx={{
                        overflow: "auto",
                        height: "auto",
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <img
                        src={props.item.Photo}
                        style={{
                            width: '25vw',
                            // width:'100%',
                            height: '41vh',
                            objectFit: 'fill',
                            transform: `scale(${scale}) rotate(${rotation}deg)`,
                        }}
                    />
                </Box>
            </>
        );
    }

    const handleDrugChange = async (event, value) => {
        setSelectedDrug(value);
        if (value) {
            const filtered = itemData.filter(item => item.Drug_Name === value.Drug_Name);
            setFilteredData(filtered);
        } else {
            setFilteredData(itemData)
        }
    };


    return (
        <ThemeProvider theme={theme}>
            {
                itemData && itemData.length > 0 ? (
                    itemData === 'Data not found' ? (
                        <>
                            <Paper
                                sx={{
                                    minHeight: 401,
                                    maxHeight: 401,
                                    padding: 2,
                                    paddingBottom: 5,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: '30px',
                                    boxShadow: '0px 1px 10px rgba(255, 162, 97, 0.5)'
                                }}
                                elevation={5}
                            >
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
                            </Paper>
                        </>
                    ) : (
                        <>
                            < Grid container spacing={2} justifyContent={'center'}>
                                <Grid item xs={12} sm={5}>
                                    <Paper
                                        sx={{
                                            minHeight: 445,
                                            maxHeight: 445,
                                            paddingTop: '0.7vw',
                                            paddingLeft: '0.7vw',
                                            paddingRight: '0.7vw',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            boxShadow: '0px 1px 10px rgba(255, 162, 97, 0.5)'
                                        }}
                                        elevation={5}
                                    >
                                        <Grid container spacing={2} sx={{ justifyContent: 'center' }}>
                                            <Grid item xs={12} sm={12}>
                                                <Badge badgeContent={itemData.length} max={10000} color="primary" style={{ width: '100%' }}>

                                                    <Autocomplete
                                                        disablePortal
                                                        id="combo-box-demo"
                                                        options={itemData}
                                                        fullWidth
                                                        value={selectedDrug}
                                                        onChange={handleDrugChange}
                                                        getOptionLabel={(option) => option.Drug_Name}
                                                        // getOptionLabel={(option) =>
                                                        //     drugNameMapping[option.Drug_Name] || option.Drug_Name
                                                        // }
                                                        renderInput={(params) => (
                                                            <TextField
                                                                {...params}
                                                                size='small'
                                                                label={labelNPlaceholder}
                                                                placeholder={labelNPlaceholder}
                                                                fullWidth
                                                                InputProps={{
                                                                    ...params.InputProps,
                                                                    startAdornment: (
                                                                        <InputAdornment position="start">
                                                                            <img width={'25px'} src={photograph_image} alt="modern_info" />
                                                                        </InputAdornment>
                                                                    ),
                                                                }}
                                                            />
                                                        )}
                                                    />

                                                </Badge>
                                            </Grid>
                                        </Grid>

                                        <ImageList className={classes.containerImage} sx={{ width: '100%' }} cols={6} rowHeight={100}>
                                            {filteredData.map((item, index) => (
                                                <ImageListItem key={item.img}>
                                                    <img
                                                        srcSet={`${item.Photo}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                                                        src={`${item.Photo}?w=164&h=164&fit=crop&auto=format`}
                                                        alt={item.Drug_Name}
                                                        loading="lazy"
                                                        onClick={() => {
                                                            setSelectedImage(index);
                                                            handleReset();
                                                        }}
                                                        style={{
                                                            cursor: 'pointer',
                                                            opacity: selectedImage === index ? 0.5 : 1
                                                        }}
                                                    />
                                                    <ImageListItemBar
                                                        sx={{
                                                            textAlign: "center",
                                                            height: "20%",
                                                        }}
                                                        title={
                                                            <Typography variant="body2" sx={{ fontSize: '0.8em', fontWeight: 'normal' }}>
                                                                {item.Drug_Name}
                                                                {/* {drugNameMapping[item.Drug_Name] || item.Drug_Name} */}
                                                            </Typography>
                                                        }
                                                    />
                                                </ImageListItem>
                                            ))}
                                        </ImageList>

                                    </Paper>
                                </Grid>

                                <Grid item xs={12} sm={7}>
                                    <Paper
                                        sx={{
                                            minHeight: 445,
                                            maxHeight: 445,
                                            paddingTop: '0.7vw',
                                            paddingLeft: '0.7vw',
                                            paddingRight: '0.7vw',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            boxShadow: '0px 1px 10px rgba(255, 162, 97, 0.5)'
                                        }}
                                        elevation={5}
                                    >
                                        <Box>
                                            <Carousel
                                                fullHeightHover={false}
                                                navButtonsAlwaysVisible
                                                animation='fade'
                                                duration={700}
                                                index={selectedImage}
                                                autoPlay={false}
                                                indicators={false}
                                                navButtonsProps={{
                                                    style: {
                                                        color: '#ff4c00',
                                                        backgroundColor: 'white',
                                                        borderRadius: 0
                                                    }
                                                }}
                                                NextIcon={<ArrowForwardIosRoundedIcon />}
                                                PrevIcon={<ArrowBackIosNewRoundedIcon />}
                                                onChange={(index) => setSelectedImage(index)}
                                            >
                                                {filteredData.map((item, i) => (
                                                    <Item key={i} item={item} data={filteredData} />
                                                ))}
                                            </Carousel>
                                        </Box>
                                    </Paper>
                                </Grid>
                            </Grid>
                        </>
                    )
                ) : (
                    <>
                        <Paper
                            sx={{
                                minHeight: 401,
                                maxHeight: 401,
                                padding: 2,
                                paddingBottom: 5,
                                display: 'flex',
                                flexDirection: 'column',
                                borderRadius: '30px',
                                boxShadow: '0px 1px 10px rgba(255, 162, 97, 0.5)'
                            }}
                            elevation={5}
                        >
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
                        </Paper>
                    </>
                )
            }
        </ThemeProvider >
    );
};
