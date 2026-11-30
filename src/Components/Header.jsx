// import React from 'react'
// import AppBar from '@mui/material/AppBar'
// import Box from '@mui/material/Box'
// import Toolbar from '@mui/material/Toolbar'
// import Typography from '@mui/material/Typography'
// import Button from '@mui/material/Button'
// import { Link } from 'react-router-dom'
// import { FaMotorcycle } from 'react-icons/fa'

// function Header() {
//   return (
//     <Box>
//       <AppBar position="static" sx={{background:'#111827'}}>
//         <Toolbar>
//           <FaMotorcycle className="fs-2 text-warning me-3"/>

//           <Typography variant="h6" sx={{flexGrow:1,fontWeight:'bold'}}>
//             <Link to={'/'} className="text-light text-decoration-none">VINTAGE RIDES </Link>
//           </Typography>

//           <Link to={'/'} className="text-light text-decoration-none mx-3">HOME</Link>
//           <Link to={'/bikes'} className="text-light text-decoration-none mx-3">BIKES</Link>
//           <Link to={'/all-bookings'} className="text-light text-decoration-none mx-3">BOOKINGS</Link>

//           <Link to={"/add-bike" }className="btn btn-warning fw-bold ms-3">
//             ADD BIKE
//           </Link>
//         </Toolbar>
//       </AppBar>
//     </Box>
//   )
// }

// export default Header

import React,{useState} from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router-dom'
import { FaMotorcycle } from 'react-icons/fa'
import { FaBars,FaTimes } from 'react-icons/fa'

function Header() {

  const [menu,setMenu] = useState(false)

  return (
    <Box>
      <AppBar position="static" sx={{background:'#111827'}}>
        <Toolbar className="container-fluid flex-wrap">

          <FaMotorcycle className="fs-2 text-warning me-3"/>

          <Typography variant="h6" sx={{flexGrow:1,fontWeight:'bold'}}>
            <Link to="/" className="text-light text-decoration-none">
              VINTAGE RIDES
            </Link>
          </Typography>

          {/* Desktop Menu */}

          <div className="d-none d-md-flex align-items-center">

            <Link to="/" className="text-light text-decoration-none mx-3">HOME</Link>
            <Link to="/bikes" className="text-light text-decoration-none mx-3">BIKES</Link>
            <Link to="/all-bookings" className="text-light text-decoration-none mx-3">BOOKINGS</Link>

            <Link to="/add-bike" className="btn btn-warning fw-bold ms-3">
              ADD BIKE
            </Link>

          </div>

          {/* Mobile Menu Button */}

          <button
            className="btn text-light fs-3 d-md-none"
            onClick={()=>setMenu(!menu)}
          >
            {menu ? <FaTimes/> : <FaBars/>}
          </button>

          {/* Mobile Menu */}

          {menu && (
            <div className="d-flex flex-column w-100 text-center py-3 d-md-none">

              <Link to="/" onClick={()=>setMenu(false)} className="text-light text-decoration-none py-2">HOME</Link>

              <Link to="/bikes" onClick={()=>setMenu(false)} className="text-light text-decoration-none py-2">BIKES</Link>

              <Link to="/all-bookings" onClick={()=>setMenu(false)} className="text-light text-decoration-none py-2">BOOKINGS</Link>

              <Link to="/add-bike" onClick={()=>setMenu(false)} className="btn btn-warning fw-bold mt-2">ADD BIKE</Link>

            </div>
          )}

        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header