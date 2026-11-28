import React from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { Link } from 'react-router-dom'
import { FaMotorcycle } from 'react-icons/fa'

function Header() {
  return (
    <Box>
      <AppBar position="static" sx={{background:'#111827'}}>
        <Toolbar>
          <FaMotorcycle className="fs-2 text-warning me-3"/>

          <Typography variant="h6" sx={{flexGrow:1,fontWeight:'bold'}}>
            <Link to="/" className="text-light text-decoration-none">
              VINTAGE RIDES
            </Link>
          </Typography>

          <Link to="/" className="text-light text-decoration-none mx-3">HOME</Link>
          <Link to="/bikes" className="text-light text-decoration-none mx-3">BIKES</Link>
          <Link to="/all-bookings" className="text-light text-decoration-none mx-3">BOOKINGS</Link>

          <Link to="/add-bike" className="btn btn-warning fw-bold ms-3">
            ADD BIKE
          </Link>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header