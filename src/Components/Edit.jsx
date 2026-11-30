// import React from 'react'
// import Box from '@mui/material/Box'
// import Button from '@mui/material/Button'
// import Modal from '@mui/material/Modal'
// import { TextField } from '@mui/material'
// import { FaUserEdit } from 'react-icons/fa'
// import { toast } from 'react-toastify'
// import { editBikeApi } from '../service/apiService'

// const style = {
//   position:'absolute',
//   top:'50%',
//   left:'50%',
//   transform:'translate(-50%,-50%)',
//   width:600,
//   maxHeight:'80vh',
//   overflow:'auto',
//   bgcolor:'background.paper',
//   boxShadow:24,
//   p:4
// }

// function Edit({bikeDetails,setBikeDetails}) {

//   const [open,setOpen] = React.useState(false)

//   const handleEditBike = async () => {
//     try {
//       const response = await editBikeApi(bikeDetails.id,bikeDetails)

//       if(response.status === 200) {
//         toast.success("Bike Updated Successfully")
//         setOpen(false)
//       }
//     } catch(error) {
//       toast.error("Update Failed")
//     }
//   }

//   return (
//     <>
//       <Button onClick={()=>setOpen(true)} style={{color:'black'}}><FaUserEdit/> Edit Bike</Button>
//       <Modal open={open} onClose={()=>setOpen(false)}>
//         <Box sx={style}>
//           <h3 className="mb-4">Edit Bike Details</h3>

//           {['name','brand','category','year','engineCC','price','image','description'].map(item=>(
//             <TextField
//               key={item}
//               fullWidth
//               label={item}
//               className="mb-3"
//               value={bikeDetails?.[item] || ''}
//               onChange={e=>setBikeDetails({...bikeDetails,[item]:e.target.value})}/>
//           ))}
//           <Button variant="contained" onClick={handleEditBike}> UPDATE BIKE</Button>
//         </Box>
//       </Modal>
//     </>
//   )
// }

// export default Edit

import React from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Modal from '@mui/material/Modal'
import { TextField } from '@mui/material'
import { FaUserEdit } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { editBikeApi } from '../service/apiService'

const style = {
  position:'absolute',
  top:'50%',
  left:'50%',
  transform:'translate(-50%,-50%)',
  width:{xs:'90%',sm:'80%',md:600},
  maxHeight:'85vh',
  overflowY:'auto',
  bgcolor:'background.paper',
  boxShadow:24,
  p:{xs:2,sm:3,md:4},
  borderRadius:2
}

function Edit({bikeDetails,setBikeDetails}) {

  const [open,setOpen] = React.useState(false)

  const handleEditBike = async () => {
    try {
      const response = await editBikeApi(bikeDetails.id,bikeDetails)

      if(response.status === 200) {
        toast.success("Bike Updated Successfully")
        setOpen(false)
      }
    } catch(error) {
      toast.error("Update Failed")
    }
  }

  return (
    <>
      <Button onClick={()=>setOpen(true)} style={{color:'black'}}>
        <FaUserEdit/> Edit Bike
      </Button>

      <Modal open={open} onClose={()=>setOpen(false)}>
        <Box sx={style}>

          <h3 className="mb-4 text-center text-md-start">Edit Bike Details</h3>

          {['name','brand','category','year','engineCC','price','image','description'].map(item=>(
            <TextField
              key={item}
              fullWidth
              size="small"
              label={item}
              className="mb-3"
              value={bikeDetails?.[item] || ''}
              onChange={e=>setBikeDetails({...bikeDetails,[item]:e.target.value})}
            />
          ))}

          <div className="d-flex flex-column flex-sm-row gap-2">
            <Button fullWidth variant="contained" onClick={handleEditBike}>
              UPDATE BIKE
            </Button>

            <Button fullWidth variant="outlined" onClick={()=>setOpen(false)}>
              CANCEL
            </Button>
          </div>

        </Box>
      </Modal>
    </>
  )
}

export default Edit