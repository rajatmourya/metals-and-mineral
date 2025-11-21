import { Container, Button, Box, Stack, Typography, createTheme, ThemeProvider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import React from 'react';
import page_not_found from '../../images/page_not_found.gif'
import BackToHome from '../../images/back_to_home.png'

const theme = createTheme({
  palette: {
    primary: {
      main: '#37474F',
    }
  }
});

export const ErrorComponent = () => {
  const navigate = useNavigate();

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="xl">
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          style={{ minHeight: '100vh' }}
        >
          <img
            src={page_not_found}
            alt="Page not found"
            style={{ width: '100%', height: 'auto', maxWidth: '600px' }}
          />

          <Stack direction="row" spacing={2}>
            <Button
              startIcon={<img src={BackToHome} alt="Back to home" style={{ width: '24px', height: '24px' }} />}
              size='large'
              variant="outlined"
              color="primary"
              onClick={() => navigate('/')}
              sx={{ borderRadius: '50px' }}
            >
              <Typography
                variant='h5'
                fontWeight={'normal'}
              >
                Back to Home
              </Typography>
            </Button>
          </Stack>
        </Box>
      </Container>
    </ThemeProvider>
  );
};
