import React from 'react'
import BikeInput from '../Components/BikeInput'
import Preview from '../Components/Preview'


function Info() {

  const [bikeDetails, setBikeDetails] = React.useState({
    name: '',
    brand: '',
    category: '',
    year: '',
    engineCC: '',
    price: '',
    image: '',
    description: ''
  })

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-5">ADD YOUR MOTORCYCLE</h2>

      <div className="row">
        <div className="col-lg-6 shadow rounded p-4">
          <BikeInput
            bikeDetails={bikeDetails}
            setBikeDetails={setBikeDetails}
          />
        </div>

        <div className="col-lg-6">
          {bikeDetails.name &&
            <Preview bikeDetails={bikeDetails} />
          }
        </div>
      </div>
    </div>
  )
}

export default Info