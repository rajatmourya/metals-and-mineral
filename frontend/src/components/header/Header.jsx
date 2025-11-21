// import { Container, Typography } from '@mui/material'
// import React from 'react'
// import { motion } from "framer-motion"

// export const Header = () => {
//     return (
//         <div>
//             <Container
//                 maxWidth="lg"
//                 style={{ marginTop: "20px" }}
//             >
//                 <Typography
//                     variant='h5'
//                     style={{ color: "grey" }}
//                     justifyContent={'center'}
//                     alignItems={'center'}
//                     textAlign={'center'}
//                     fontWeight={'light'}
//                 >
//                     Traditional Medicine - Metals & Minerals
//                 </Typography>
//             </Container>
//         </div>
//     )
// }

import { Container, Typography } from '@mui/material'
import React from 'react'
import { motion, AnimatePresence } from "framer-motion"

export const Header = () => {
    return (
        <div>
            <Container
                maxWidth="lg"
                style={{ marginTop: "20px", display: "flex", justifyContent: "center", alignItems: "center" }}
            >
                <Typography
                    variant='h5'
                    style={{ color: "grey", textAlign: "center" }}
                    fontWeight={'light'}
                >
                    <AnimatePresence>
                        <motion.div 
                            key="text"
                            initial={{ y: -50 }} 
                            animate={{ y: 0 }} 
                            exit={{ y: -50 }}
                        >
                            Traditional Medicine - Metals & Minerals
                        </motion.div>
                    </AnimatePresence>
                </Typography>
            </Container>
        </div>
    )
}

