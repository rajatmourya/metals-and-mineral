import { Box, Container, Grid, IconButton } from '@mui/material';
import { Cards } from './Cards';
import { motion } from 'framer-motion';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import about from '../../images/about.png'
import information from '../../images/information.png'
import photograph from '../../images/photograph.png'
import modern_info from '../../images/modern_info.png'
import identification from '../../images/identification.png'
import toxicity from '../../images/toxicity.png'
import glossary from '../../images/glossary.png'
import faq from '../../images/faq.png'
import search from '../../images/search.png'
import { useEffect } from 'react';
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material"
import '../../App.css'


export const DisplayCards = () => {

    const navigate = useNavigate();
    const [selectedCard, setSelectedCard] = useState(null);
    
    const handleCardClick = (value) => {
        setSelectedCard(selectedCard === value ? null : value);
        switch (value) {
            case 'About':
                // navigate('/about');
                navigate('/');
                break;
            case 'Information':
                navigate('/information');
                break;
            case 'Photograph':
                navigate('/photograph');
                break;
            case 'Modern Information':
                navigate('/modern_information');
                break;
            case 'Identification':
                navigate('/identification');
                break;
            case 'Toxicity':
                navigate('/toxicity');
                break;
            case 'Glossary':
                navigate('/glossary');
                break;
            case 'FAQ':
                navigate('/faq');
                break;
            case 'Search':
                navigate('/search');
                break;
            case 'Glossary':
                navigate('/glossary');
                break;
            default:
                console.log('Invalid value');
        }
    };

    // Custom Arrow Components using MUI Icons
    const PrevArrow = (props) => {
        const { onClick } = props;
        return (
            <div
                style={{
                    position: 'absolute',
                    left: '-50px',   // Move further left
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 3,       // Higher than container
                    cursor: 'pointer',
                }}
                onClick={onClick}
            >
                <ArrowBackIos fontSize="medium" style={{ color: '#555555' }} />
            </div>
        );
    };

    const NextArrow = (props) => {
        const { onClick } = props;
        return (
            <div
                style={{
                    position: 'absolute',
                    right: '-50px',   // Move further right
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 3,       // Higher than container
                    cursor: 'pointer',
                }}
                onClick={onClick}
            >
                <ArrowForwardIos fontSize="medium" style={{ color: '#555555' }} />
            </div>
        );
    };

    // Slider Settings
    const settings = {
        dots: true,
        infinite: false,
        speed: 700,
        slidesToShow: 5,
        slidesToScroll: 5,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    const cardData = [
        { image: about, title: "About", bcolor: "#FFE6E6", shadowcolor: "rgb(255, 120, 120)" },
        { image: information, title: "Information", bcolor: "#D7E5FF", shadowcolor: "rgb(108, 159, 255)" },
        { image: photograph, title: "Photograph", bcolor: "#FFE4D1", shadowcolor: "rgb(255, 162, 97)" },
        { image: modern_info, title: "Modern Information", bcolor: "#FFE1F4", shadowcolor: "rgb(255, 134, 210)" },
        { image: identification, title: "Identification", bcolor: "#EDECFF", shadowcolor: "rgb(134, 124, 255)" },
        { image: toxicity, title: "Toxicity", bcolor: "#FFF1E0", shadowcolor: "rgb(255, 167, 62)" },
        { image: glossary, title: "Glossary", bcolor: "#E0F8FE", shadowcolor: "rgb(108, 226, 255)" },
        { image: faq, title: "FAQ", bcolor: "#FFE3E3", shadowcolor: "rgb(255, 77, 77)" },
        { image: search, title: "Search", bcolor: "#EAFFF0", shadowcolor: "rgb(60, 255, 113)" },
    ];

    return (
        <div>
            <Container maxWidth="xl">
                <Slider {...settings}>
                    {cardData.map((card, index) => (
                        <Cards
                            key={index}
                            image={card.image}
                            title={card.title}
                            bcolor={card.bcolor}
                            shadowcolor={card.shadowcolor}
                            isSelected={selectedCard === card.title}
                            onClick={() => handleCardClick(card.title)}
                        />
                    ))}
                </Slider>
            </Container>
        </div>
    )
}

