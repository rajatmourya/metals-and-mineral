import { Container, Typography, Card, Box, Grid } from '@mui/material'
import React from 'react'

export const About = () => {
    return (
        <Container maxWidth="xl" style={{ marginTop: "30px", textAlign: 'justify' }}>
            <Card sx={{
                background: 'linear-gradient(to bottom right, #EFEFF9, #F2BEB1)',
                padding: '3vh',
                paddingTop: '3vh',
                borderRadius: '30px',
                elevation: 10
            }}>
                <Card sx={{
                    backgroundColor: "#FFE6E6",
                    border: "1px",
                    borderStyle: "solid",
                    borderRadius: "50px",
                    textAlign: "center",
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '18px',
                    paddingTop: '7px',
                    margin: "0 auto",
                    width: "90%",
                    maxWidth: "1200px",
                    marginBottom:"15px"
                }}>
                    <Typography
                        variant="h6"
                        align="center"
                        sx={{ color: "#ff4d4d", textAlign: "center" }}
                        fontWeight="bold"
                        gutterBottom
                    >
                        ABOUT DATABASE
                    </Typography>
                </Card>
                
                <Box sx={{ fontStyle: 'italic' }}>

                    {/* <Grid container marginTop={0} padding={"30px"}>
                        <Grid item xs={12} sm={12} md={6} lg={7}>
                            <Box marginTop={"-60px"}>
                                <img src="/images/about_database.png" alt="About Us" style={{ maxWidth: '100%', height: 'auto' }} />
                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={12} md={6} lg={5}>
                            <Box marginTop={"20px"}>
                                <Typography
                                    variant="h6"
                                    align="left"
                                    sx={{ color: "#ff4d4d", fontStyle: "italic" }}
                                    fontWeight={'bold'}
                                >
                                    Genesis
                                </Typography>

                                <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                    The basic concept of the present work is to put together the available documentary evidence on metals and mineral medicine; tradition of our country; and create a foundation for various purposes. Rasashastra is catering to the needs of patients either as a single drug or as an ingredient of a formulation...
                                </Typography>

                                <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                    The science is always been questioned and challenged by modern chemists and other scientists for its use of metals and minerals as medicines. This happens partly due to the Sanskrit language in which the knowledge has flourished...
                                </Typography>

                                <Typography
                                    variant="h6"
                                    align="left"
                                    sx={{ color: "#ff4d4d" }}
                                    fontWeight={'bold'}
                                >
                                    The Users
                                </Typography>

                                <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                    The database is aimed at undergraduate and postgraduate students, pharmaceutical companies, and research workers. To cater to the needs of each of these sectors, it is designed in a specific way...
                                </Typography>

                                <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                    <span style={{ fontWeight: 'bold' }}>•</span> Requirements of undergraduate students can be fulfilled by the summary part of each drug. Summary is prepared from mainly Rasaratnasammuchaya, Ayurvedaprakash, and Rasatarangini as these texts are considered most practical and authentic...
                                </Typography>

                                <Typography variant="body1">
                                    <span style={{ fontWeight: 'bold' }}>•</span> The postgraduate students, researchers, and others can use detailed information on each drug compiled and translated from each book...
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid> */}

                    <Grid container marginTop={0} spacing={0} padding={"5px"} alignItems={''} justifyContent="center">
                        <Grid item xs={12} style={{ position: 'relative', padding: 0 }}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    backgroundImage: "url('/images/Methodology.jpg')",
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    height: '100vh', // Adjust to your desired height
                                    display: 'flex',
                                    // alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '50px',
                                    color: '#fff', // Text color for readability
                                }}
                            >
                                <Grid container marginTop={0} padding={"30px"} justifyContent="center">
                                    <Grid
                                        item
                                        xs={12}
                                        sx={{
                                            position: 'relative',
                                            height: '500px', // Adjust based on your design needs
                                            // backgroundImage: "url('/images/frame3.jpg')",
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: '0px', // Distance from the top
                                                left: '0px', // Distance from the left
                                                backgroundColor: 'rgba(0, 0, 0, 0)', // Overlay for readability
                                                padding: '30px',
                                                borderRadius: '10px',
                                                // color: '#fff',
                                                color: '#333333',
                                                maxWidth: '450px', // Adjust the width based on content
                                            }}
                                        >
                                            <Typography
                                                variant="h6"
                                                align="left"
                                                sx={{ color: "#ff4d4d", fontStyle: "italic" }}
                                                fontWeight={'bold'}
                                            >
                                                Genesis
                                            </Typography>

                                            <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                                The basic concept of the present work is to put together the available documentary evidence on metals and mineral medicine; tradition of our country; and create a foundation for various purposes. Rasashastra is catering to the needs of patients either as a single drug or as an ingredient of a formulation...
                                            </Typography>

                                            <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                                The science is always been questioned and challenged by modern chemists and other scientists for its use of metals and minerals as medicines. This happens partly due to the Sanskrit language in which the knowledge has flourished...
                                            </Typography>

                                            <Typography
                                                variant="h6"
                                                align="left"
                                                sx={{ color: "#ff4d4d" }}
                                                fontWeight={'bold'}
                                            >
                                                The Users
                                            </Typography>

                                            <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                                The database is aimed at undergraduate and postgraduate students, pharmaceutical companies, and research workers. To cater to the needs of each of these sectors, it is designed in a specific way...
                                            </Typography>

                                            <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                                                <span style={{ fontWeight: 'bold' }}>•</span> Requirements of undergraduate students can be fulfilled by the summary part of each drug. Summary is prepared from mainly Rasaratnasammuchaya, Ayurvedaprakash, and Rasatarangini as these texts are considered most practical and authentic...
                                            </Typography>

                                            <Typography variant="body1">
                                                <span style={{ fontWeight: 'bold' }}>•</span> The postgraduate students, researchers, and others can use detailed information on each drug compiled and translated from each book...
                                            </Typography>
                                        </Box>
                                    </Grid>
                                </Grid>

                            </Box>
                        </Grid>
                    </Grid>

                    <Grid container marginTop={0} spacing={0} padding={"5px"} alignItems={'center'} justifyContent="center">
                        <Grid item xs={12} style={{ position: 'relative', padding: 0 }}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    backgroundImage: "url('/images/frame2.jpg')",
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    height: '100vh', // Adjust to your desired height
                                    display: 'flex',
                                    // alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '50px',
                                    color: '#fff', // Text color for readability
                                }}
                            >
                                <Grid container marginTop={0} padding={"30px"} justifyContent="center">
                                    <Grid
                                        item
                                        xs={12}
                                        sx={{
                                            position: 'relative',
                                            height: '500px', // Adjust based on your design needs
                                            // backgroundImage: "url('/images/frame3.jpg')",
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: '80px', // Distance from the top
                                                left: '30px', // Distance from the left
                                                backgroundColor: 'rgba(0, 0, 0, 0)', // Overlay for readability
                                                padding: '30px',
                                                borderRadius: '10px',
                                                // color: '#fff',
                                                color: '#333333',
                                                maxWidth: '500px', // Adjust the width based on content
                                            }}
                                        >
                                            <Typography
                                                variant="h6"
                                                align="left"
                                                sx={{ color: "#ff4d4d" }}
                                                fontWeight={'bold'}
                                                marginBottom={"5px"}
                                                marginTop={"-80px"}
                                            >
                                                The Methodology
                                            </Typography>

                                            <Typography variant="body1" paragraph>
                                                Methodology developed to give the data present shape is in four steps...
                                            </Typography>

                                            <Typography variant="body1" paragraph>
                                                Sorting of the texts -<br />
                                                Group A - Texts devoted to Rasashastra--researched edited reprints<br />
                                                Group B - Samhitas and widely used compendia of Ayurveda<br />
                                                Group C - Archive texts<br />
                                                Group IV - Modern texts on mineralogy and geology...
                                            </Typography>

                                            <Typography variant="body1" paragraph>
                                                Categorization of the complete data Drugs, equipment, weights and measures etc...
                                            </Typography>

                                            <Typography variant="body1" paragraph>
                                                Sub-categorization into fields identification, processes, dose, duration, toxic effects etc...
                                            </Typography>

                                            <Typography variant="body1">
                                                Translation of shloka; splitting the shloka into processing drugs, yantra, process frequency etc. and its arrangement in the pre-decided format developed on actual work practices...
                                            </Typography>

                                        </Box>
                                    </Grid>
                                </Grid>

                            </Box>
                        </Grid>
                    </Grid>

                    <Box sx={{ padding: "30px", marginTop: "0px" }}>
                        <Box sx={{ marginX: "10px" }}>
                            <Typography variant="body1" paragraph>
                                Structure of the database is based on the basic layout described in the Rasashastra texts. Some books are also referred to develop a clear understanding of concepts but are not included as a part of the database...  In short, one can get the following in this database...
                            </Typography>
                        </Box>

                        <Grid container marginTop={"-20px"} spacing={5} paddingX={"30px"}>
                            <Grid item xs={12} sm={12} md={6} lg={6}>
                                <Typography variant="body1">
                                    • Monographs of drugs in a specific sequence.<br />
                                    • Equipments required to conduct procedures.<br />
                                    • Weights and measures with conversion table.<br />
                                    • Glossary of terminology of Rasashastra.<br />
                                    • Glossary of diseases and conditions that occur in the texts.<br />
                                </Typography>
                            </Grid>
                            <Grid item xs={12} sm={12} md={6} lg={6}>
                                <Typography variant="body1">
                                    • Botanical names of plants.<br />
                                    • Identification guidelines of drugs in co-relational manner.<br />
                                    • Toxicities and antidotes of drugs.<br />
                                    • Photographs of assemblies and drugs.<br />
                                    • Articles to know more about the science Rasashastra.
                                </Typography>
                            </Grid>
                        </Grid>
                    </Box>


                    {/* <Grid container marginTop={0} spacing={2} padding={"30px"}>
                        <Grid item xs={12} sm={12} md={6} lg={7}>
                            <Box marginTop={"-80px"}>
                                <img src="/images/frame2.jpg" alt="About-Us" style={{ maxWidth: '80%', height: 'auto' }} />
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={12} md={6} lg={5}>
                            <Box marginTop={"-60px"}>
                                <Typography
                                    variant="h6"
                                    align="left"
                                    sx={{ color: "#ff4d4d" }}
                                    fontWeight={'bold'}
                                    marginBottom={"5px"}
                                >
                                    The Limitations
                                </Typography>
                                <Typography variant="body1" paragraph>
                                    There are certain limitations to the database. At places meanings of words and sentences are unclear or ambiguous or we are unable to co-relate or interpret; we have put a question-mark. It is very difficult to separate alchemy from Medicine particularly in case of mercury. Though the saying goes 'Alchemical procedures are confirmatory tests to permit the use of Mercury and other metals in human body', we have followed the line of Rasaratnasamucchaya and Ayurveda Prakash and restricted the database towards medicinal aspect letting apart, Dehavad or rejuvenation.
                                </Typography>

                                <Typography variant="body1" paragraph>
                                    We also have restricted ourselves to the single drug processings and therapeutics and have not indulged in formulations and 'amayika prayoga (main drug+ sahayogi drug + anupan).
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid> */}

                    <Grid container marginTop={0} spacing={0} padding={"30px"} alignItems="center">
                        {/* <Grid item xs={12} sm={12} md={6} lg={6} sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box marginTop={"-50px"} marginBottom={0}>
                                <img src="/images/frame2.jpg" alt="About-Us" style={{ maxWidth: '80%', height: 'auto' }} />
                            </Box>
                        </Grid> */}
                        <Grid item xs={12} sm={12} md={12} lg={12} sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box marginTop={"-20px"} marginBottom={0}>
                                <Typography
                                    variant="h6"
                                    align="left"
                                    sx={{ color: "#ff4d4d" }}
                                    fontWeight={'bold'}
                                    marginBottom={"5px"}
                                >
                                    The Limitations
                                </Typography>
                                <Typography variant="body1" paragraph>
                                    There are certain limitations to the database. At places meanings of words and sentences are unclear or ambiguous or we are unable to co-relate or interpret; we have put a question-mark. It is very difficult to separate alchemy from Medicine particularly in case of mercury. Though the saying goes 'Alchemical procedures are confirmatory tests to permit the use of Mercury and other metals in human body', we have followed the line of Rasaratnasamucchaya and Ayurveda Prakash and restricted the database towards medicinal aspect letting apart, Dehavad or rejuvenation.
                                </Typography>

                                <Typography variant="body1" paragraph>
                                    We also have restricted ourselves to the single drug processings and therapeutics and have not indulged in formulations and 'amayika prayoga (main drug + sahayogi drug + anupan).
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>

                    {/* <Grid container marginTop={0} spacing={5} padding={"30px"} alignItems={'center'}>
                        <Grid item xs={12} sm={12} md={6} lg={7}>
                            <Box marginTop={"-50px"}>
                                <Typography
                                    variant="h6"
                                    align="left"
                                    sx={{ color: "#ff4d4d" }}
                                    fontWeight={'bold'}
                                    marginBottom={"5px"}
                                >
                                    The Highlights of Database
                                </Typography>
                                <Typography variant="body1" paragraph>
                                    • Translation in interpretative manner, rather than literary as this is a practical science wherein manufacture of medicines from crude drug is documented.<br />
                                    • Information in digital media should serve as a basis of formation of different hypotheses; fundamental and applied.<br />
                                    • Wider application in student community, scientist community and industry as it has tried to put all possible and available sources at one place.<br />
                                </Typography>
                                <Typography variant="body1" paragraph>
                                    As the technology is advancing it is a demand of the time that the age old science and wisdom should adopt new techniques. To develop itself further for the betterment of whole mankind it needs a facelift. This can be achieved only when one gets a complete idea of themes, concepts, theories, principles and minute details explained in the science. The ground work of 'what is known today and the rational behind it' can open up new horizons for any science; this thought has lead to the genesis of the Database.
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={12} md={6} lg={5}>
                            <Box marginTop={"-50px"}>
                                <img src="/images/frame3.jpg" alt="About Us" style={{ maxWidth: '100%', height: 'auto' }} />
                            </Box>
                        </Grid>
                    </Grid> */}


                    <Grid container marginTop={0} spacing={0} padding={"5px"} alignItems={'center'} justifyContent="center">
                        <Grid item xs={12} style={{ position: 'relative', padding: 0 }}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    backgroundImage: "url('/images/frame3.jpg')",
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    height: '100vh', // Adjust to your desired height
                                    display: 'flex',
                                    // alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '50px',
                                    color: '#fff', // Text color for readability
                                }}
                            >
                                <Grid container marginTop={0} padding={"30px"} justifyContent="center">
                                    <Grid
                                        item
                                        xs={12}
                                        sx={{
                                            position: 'relative',
                                            height: '500px', // Adjust based on your design needs
                                            // backgroundImage: "url('/images/frame3.jpg')",
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: '30px', // Distance from the top
                                                left: '30px', // Distance from the left
                                                backgroundColor: 'rgba(0, 0, 0, 0)', // Overlay for readability
                                                padding: '30px',
                                                borderRadius: '10px',
                                                // color: '#fff',
                                                color: '#333333',
                                                maxWidth: '500px', // Adjust the width based on content
                                            }}
                                        >
                                            <Typography
                                                variant="h6"
                                                align="left"
                                                sx={{ color: "#ff4d4d" }}
                                                fontWeight={'bold'}
                                                marginBottom={"5px"}
                                            >
                                                The Highlights of Database
                                            </Typography>
                                            <Typography variant="body1" paragraph>
                                                • Translation in interpretative manner, rather than literary as this is a practical science wherein manufacture of medicines from crude drug is documented.<br />
                                                • Information in digital media should serve as a basis of formation of different hypotheses; fundamental and applied.<br />
                                                • Wider application in student community, scientist community and industry as it has tried to put all possible and available sources at one place.<br />
                                            </Typography>
                                            <Typography variant="body1" paragraph>
                                                As the technology is advancing it is a demand of the time that the age-old science and wisdom should adopt new techniques. To develop itself further for the betterment of the whole mankind, it needs a facelift. This can be achieved only when one gets a complete idea of themes, concepts, theories, principles, and minute details explained in the science. The groundwork of 'what is known today and the rationale behind it' can open up new horizons for any science; this thought has led to the genesis of the Database.
                                            </Typography>
                                        </Box>
                                    </Grid>
                                </Grid>

                            </Box>
                        </Grid>
                    </Grid>

                </Box>
            </Card>
        </Container>
    )
}