import React,{useEffect,useState} from 'react'
import { Link } from 'react-router-dom'
import { getAllBikesApi } from '../service/apiService'
import { FaMotorcycle } from 'react-icons/fa'

function Bikes() {

const [allBikes,setAllBikes] = useState([])
const [currentPage,setCurrentPage] = useState(1)

const bikesPerPage = 3

useEffect(()=>{
getAllBikes()
},[])

const getAllBikes = async () => {
try {
const response = await getAllBikesApi()
if(response.status === 200) {
setAllBikes(response.data)
}
} catch(error) {
console.log(error)
}
}

const lastBike = currentPage * bikesPerPage
const firstBike = lastBike - bikesPerPage
const currentBikes = allBikes.slice(firstBike,lastBike)
const totalPages = Math.ceil(allBikes.length / bikesPerPage)

return (
<div className="container my-5">
<h1 className="text-center fw-bold">EXPLORE OUR BIKES</h1>
<p className="text-center text-secondary">
Choose your next adventure.
</p>

<div className="row g-4 mt-3">
    {allBikes.length > 0 ?
      currentBikes.map(bike=>(
        <div className="col-lg-4 col-md-6" key={bike.id}>
          <div className="card shadow border-0 h-100">

            <img src={bike.image} alt={bike.name}
              className="card-img-top"
              style={{height:'230px',objectFit:'cover'}}/>

            <div className="card-body">
              <h4>{bike.name}</h4>
              <p className="text-secondary">{bike.brand} | {bike.engineCC} CC</p>

              <h5 className="text-warning">
                ₹{bike.price} / Day
              </h5>

              <Link to={`/bike/${bike.id}`}
                className="btn btn-dark w-100 mt-3">
                VIEW DETAILS
              </Link>
            </div>
          </div>
        </div>
      ))
      :
      <div className="text-center py-5">
        <FaMotorcycle className="fs-1 text-warning"/>
        <h4 className="mt-3">No Bikes Available</h4>
        <p>Add your first bike to get started.</p>
        <Link to="/add-bike" className="btn btn-warning">
          ADD BIKE
        </Link>
      </div>
    }
  </div>

  {totalPages > 1 &&
    <div className="d-flex justify-content-center mt-4">
      <button className="btn btn-dark me-2"
        disabled={currentPage === 1}
        onClick={()=>setCurrentPage(currentPage - 1)}>
        Previous
      </button>

      {[...Array(totalPages)].map((_,index)=>(
        <button key={index}
          className={`btn mx-1 ${currentPage === index + 1 ? 'btn-warning' : 'btn-outline-dark'}`}
          onClick={()=>setCurrentPage(index + 1)}>
          {index + 1}
        </button>
      ))}

      <button className="btn btn-dark ms-2"
        disabled={currentPage === totalPages}
        onClick={()=>setCurrentPage(currentPage + 1)}>
        Next
      </button>
    </div>
  }

</div>
)
}

export default Bikes