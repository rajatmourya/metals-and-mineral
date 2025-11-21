import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Box, CardMedia, Typography } from '@mui/material';


export const Cards = (props) => {

    return (
        <div onClick={props.onClick}>
            <Card
                elevation={7}
                sx={{ minWidth: 200, height: 135 }}
                style={{ backgroundColor: props.bcolor, cursor: 'pointer', boxShadow: props.isSelected ? `0 8px 20px ${props.shadowcolor}` : '0 2px 8px rgba(0, 0, 0, 0.3)' }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 8px 20px ${props.shadowcolor}`;
                }}
                onMouseLeave={(e) => {
                    if (!props.isSelected) {
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
                    }
                }}
            >
                <Box
                    marginTop={3}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                <CardMedia
                    component="img"
                    image={props.image}
                    alt="pending.."
                    style={{ width: '5vh' }}
                />
                </Box>

                <CardContent>
                    {/* <Typography variant='subtitle1' fontWeight={'medium'} style={{ color: "#484848" }}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {props.title}
                    </Typography> */}
                    <Typography variant='subtitle1' fontWeight='normal' sx={{ color: "#484848", fontSize: '1.rem', textAlign: 'center' }}>
                        {props.title}
                    </Typography>
                </CardContent>
            </Card>
        </div>
    )
}
