import React from 'react'
import { Button, Divider } from '@mui/material'

function Preview({bikeDetails}) {
  if (!bikeDetails) return null

  return (
    <div className="w-100 p-3">
      <img 
        src={bikeDetails.image}
        alt={bikeDetails.name}
        className="img-fluid rounded mb-3" style={{height:'150px',width:'300px',objectFit:'cover'}}/>

      <h2>{bikeDetails.name}</h2>
      <h5 className="text-secondary">{bikeDetails.brand}</h5>

      <Divider className="my-3"/>

      <p>Category: {bikeDetails.category}</p>
      <p>Year: {bikeDetails.year}</p>
      <p>Engine: {bikeDetails.engineCC} CC</p>
      <p>Price per day: ₹{bikeDetails.price}</p>
      <p>{bikeDetails.description}</p>

      <Button variant="contained" color="warning">
        ₹{bikeDetails.price} / Day
      </Button>
    </div>
  )
}

export default Preview