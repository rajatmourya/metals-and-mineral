import { Container, Typography } from '@mui/material'
import React from 'react'

export const Title = (props) => {
    return (
        <div>
            <Container
                maxWidth="lg"
                style={{ marginTop: "80px" }}
            >
                <Typography
                    variant='h5'
                    style={{ color: "grey" }}
                    justifyContent={'center'}
                    alignItems={'center'}
                    textAlign={'center'}
                    fontWeight={'light'}
                >
                    {props.titleValue}
                </Typography>
            </Container>
        </div>
    )
}
