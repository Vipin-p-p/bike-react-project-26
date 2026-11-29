import React from 'react'
import { TextField, Button } from '@mui/material'
import { toast } from 'react-toastify'
import { addBikeApi } from '../service/apiService'
import { useNavigate } from 'react-router-dom'

function BikeInput({ bikeDetails, setBikeDetails }) {

  const navigate = useNavigate()

  const handleAddBike = async () => {
    const { name, brand, category, year, engineCC, price, image, description } = bikeDetails

    if (name && brand && category && year && engineCC && price && image && description) {
      try {
        const response = await addBikeApi({
          ...bikeDetails,
          available: true
        })

        if (response.status === 201) {
          toast.success("Bike Added Successfully")
          navigate('/bikes')
        }
      } catch (error) {
        toast.error("Unable to add bike")
      }
    } else {
      toast.warning("Please fill all details")
    }
  }

  return (
    <div>
      <h3 className="mb-4">Enter Bike Details</h3>

      <div className="row g-3">
        <div className="col-md-6">
          <TextField fullWidth label="Bike Name"
            value={bikeDetails.name}
            onChange={e => setBikeDetails({ ...bikeDetails, name: e.target.value })} />
        </div>

        <div className="col-md-6">
          <TextField fullWidth label="Brand"
            value={bikeDetails.brand}
            onChange={e => setBikeDetails({ ...bikeDetails, brand: e.target.value })} />
        </div>

        <div className="col-md-6">
          <TextField fullWidth label="Category"
            value={bikeDetails.category}
            onChange={e => setBikeDetails({ ...bikeDetails, category: e.target.value })} />
        </div>

        <div className="col-md-6">
          <TextField fullWidth label="Year"
            value={bikeDetails.year}
            onChange={e => setBikeDetails({ ...bikeDetails, year: e.target.value })} />
        </div>

        <div className="col-md-6">
          <TextField fullWidth label="Engine CC"
            value={bikeDetails.engineCC}
            onChange={e => setBikeDetails({ ...bikeDetails, engineCC: e.target.value })} />
        </div>

        <div className="col-md-6">
          <TextField fullWidth label="Price Per Day"
            value={bikeDetails.price}
            onChange={e => setBikeDetails({ ...bikeDetails, price: e.target.value })} />
        </div>

        <div className="col-12">
          <TextField fullWidth label="Image URL"
            value={bikeDetails.image}
            onChange={e => setBikeDetails({ ...bikeDetails, image: e.target.value })} />
        </div>

        <div className="col-12">
          <TextField fullWidth multiline rows={3} label="Description"
            value={bikeDetails.description}
            onChange={e => setBikeDetails({ ...bikeDetails, description: e.target.value })} />
        </div>
      </div>

      <Button onClick={handleAddBike} variant="contained" sx={{ background: '#d69e36', mt: 3 }}>ADD BIKE</Button>
    </div>
  )
}

export default BikeInput