import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { TiWeatherCloudy } from "react-icons/ti";

function Header() {
  return (
    <>
      <div className='app-navbar '>
        <Box sx={{ flexGrow: 1 }}>
          <AppBar position="static" sx={{ }}>
            <Toolbar>

              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }} >
                <TiWeatherCloudy   className='text-warning fs-3 m-2' />   Smart Weather App
              </Typography>

            </Toolbar>
          </AppBar>
        </Box>

      </div>


    </>
  )
}

export default Header
