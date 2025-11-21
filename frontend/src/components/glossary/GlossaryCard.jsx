import { Divider, Box, Grid, Paper, Typography, Container } from '@mui/material'
import React, { useState } from 'react'
import data_not_found from '../../images/data_not_found.png'
import glossary_image from '../../images/glossary.png'
import { makeStyles } from '@mui/styles';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Highlighter from "react-highlight-words";
import { useEffect } from 'react';
import select_dropdown_first from '../../images/select_field_glossary.gif'

// const globalTheme = createTheme();

const useStyles = makeStyles((theme) => ({
    container: {
        // padding: globalTheme.spacing(3),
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
}));

const theme = createTheme({
    palette: {
        primary: {
            main: '#00c0f0',
        }
    }
});


export default function GlossaryCard({ wordDetails, searchText }) {

    const classes = useStyles();

    const [data, setData] = useState(null);

    useEffect(() => {
        setData(wordDetails || null);
    }, [wordDetails]);

    return (
        <ThemeProvider theme={theme}>
            {
                data !== null ? (
                    <Grid container spacing={2} justifyContent={'center'}>
                        <Grid item xs={12} sm={5.5}>
                            <Paper
                                sx={{
                                    minHeight: 401,
                                    maxHeight: 401,
                                    padding: '1.5vw',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: '30px',
                                    boxShadow: '0px 1px 10px rgba(108, 226, 255, 0.5)'
                                }}
                                elevation={5}
                            >

                                <Typography
                                    // variant='h6'
                                    // textAlign={'center'}
                                    // sx={{ color: 'grey', fontWeight: 'bold' }}

                                    variant="h6"
                                    color={'GrayText'}
                                    fontWeight={'medium'}
                                    fontStyle={'oblique'}
                                    textAlign={'center'}
                                >
                                    Details
                                    <Divider />
                                </Typography>

                                <Box className={classes.container} >
                                    <Typography
                                        // mt={1}
                                        // variant='body1'
                                        // textAlign={data ? (data.Details && data.Details.length > 50 ? 'justify' : 'center') : 'center'}

                                        mt={1}
                                        variant="inherit"
                                        fontSize={20}
                                        fontStyle={'oblique'}
                                        fontWeight={'normal'}
                                        component="div"
                                        textAlign={data ? (data.Details && data.Details.length > 60 ? 'justify' : 'center') : 'center'}
                                    >
                                        {
                                            searchText && data && data.Details ? (
                                                <Highlighter
                                                    searchWords={[searchText]}
                                                    autoEscape={true}
                                                    textToHighlight={data.Details}
                                                    highlightStyle={{ fontWeight: 'bold', backgroundColor: 'transparent' }}
                                                />
                                            ) : (data && data.Details)
                                        }
                                    </Typography>
                                </Box>

                            </Paper>
                        </Grid>

                        <Grid
                            item
                            xs={12} sm={1}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                minHeight: '250px'
                            }}
                        >
                            <img width={'60px'} src={glossary_image} alt="glossary_image" />
                        </Grid>

                        <Grid item xs={12} sm={5.5}>
                            <Paper
                                sx={{
                                    minHeight: 401,
                                    maxHeight: 401,
                                    padding: '1.5vw',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: '30px',
                                    boxShadow: '0px 1px 10px rgba(108, 226, 255, 0.5)'
                                }}
                                elevation={5}
                            >
                                <Typography
                                    // variant='h6'
                                    // textAlign={'center'}
                                    // sx={{ color: 'grey', fontWeight: 'bold' }}

                                    variant="h6"
                                    color={'GrayText'}
                                    fontWeight={'medium'}
                                    fontStyle={'oblique'}
                                    textAlign={'center'}
                                >
                                    Reference
                                    <Divider />
                                </Typography>

                                <Box className={classes.container} >
                                    <Typography
                                        // mt={1}
                                        // variant='body1'
                                        // textAlign={data ? (data.reference && data.reference.length > 50 ? 'justify' : 'center') : 'center'}

                                        mt={1}
                                        variant="inherit"
                                        fontSize={20}
                                        fontStyle={'oblique'}
                                        fontWeight={'normal'}
                                        component="div"
                                        textAlign={data ? (data.reference && data.reference.length > 60 ? 'justify' : 'center') : 'center'}
                                    >
                                        {data ? (
                                            data.reference ? (
                                                data.reference
                                            ) : (
                                                <Box mt={10}>
                                                    <img width={'45px'} src={data_not_found} alt="data not found" />
                                                    Not Found
                                                </Box>
                                            )
                                        ) : null}
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>
                ) : (
                    <Paper
                        sx={{
                            minHeight: 401,
                            maxHeight: 401,
                            padding: 2,
                            paddingBottom: 5,
                            display: 'flex',
                            flexDirection: 'column',
                            borderRadius: '30px',
                            boxShadow: '0px 1px 10px rgba(108, 226, 255, 0.5)'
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
                )
            }
        </ThemeProvider >
    )
}
