import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { viewBikeApi } from '../service/apiService'
import Edit from '../Components/Edit'

function View() {

  const { id } = useParams()
  const [bike, setBike] = useState(null)

  useEffect(() => {
    getBikeDetails()
  }, [id])

  const getBikeDetails = async () => {
    try {
      const response = await viewBikeApi(id)
      if (response.status === 200) {
        setBike(response.data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  if (!bike) {
    return <div className="text-center my-5">Loading bike details...</div>
  }

  return (
    <div className="container my-5">
      <div className="row align-items-center shadow rounded p-4">

        <div className="col-lg-6">
          <img src={bike.image} alt={bike.name}
            className="img-fluid rounded"
            style={{ width: '100%', height: '350px', objectFit: 'cover' }} />
        </div>

        <div className="col-lg-6">
          <h1 className="fw-bold">{bike.name}</h1>
          <h5 className="text-secondary">{bike.brand}</h5>

          <hr />

          <p>Category: {bike.category}</p>
          <p>Year: {bike.year}</p>
          <p>Engine: {bike.engineCC} CC</p>
          <p>{bike.description}</p>

          <h3 className="text-warning">₹{bike.price} / Day</h3>

          <Link to={`/booking/${bike.id}`}
            className="btn btn-warning mt-3 me-3">BOOK NOW</Link>

          <Edit bikeDetails={bike} setBikeDetails={setBike} />
        </div>

      </div>
    </div>
  )
}

export default View