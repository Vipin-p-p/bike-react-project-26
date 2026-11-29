
import React,{useEffect,useState} from 'react'
import { getAllBookingsApi,deleteBookingApi } from '../service/apiService'
import { IoTrashBinSharp } from 'react-icons/io5'
import { toast } from 'react-toastify'

function Saved() {

  const [allBookings,setAllBookings] = useState([])
  const [currentPage,setCurrentPage] = useState(1)

  const bookingsPerPage = 5

  useEffect(()=>{
    getBookings()
  },[])

  const getBookings = async () => {
    try {
      const response = await getAllBookingsApi()
      setAllBookings(response.data)
    } catch(error) {
      console.log(error)
    }
  }

  const removeBooking = async (id) => {
    if(window.confirm("Do you want to delete this booking?")) {
      try {
        const response = await deleteBookingApi(id)
        if(response.status === 200) {
          toast.success("Booking Deleted")
          getBookings()
        }
      } catch(error) {
        toast.error("Unable to delete booking")
      }
    }
  }

  // Pagination
  const lastIndex = currentPage * bookingsPerPage
  const firstIndex = lastIndex - bookingsPerPage
  const currentBookings = allBookings.slice(firstIndex,lastIndex)
  const totalPages = Math.ceil(allBookings.length / bookingsPerPage)

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold">BOOKING HISTORY</h2>

      <div className="table-responsive mt-4">
        <table className="table table-hover shadow">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Customer</th>
              <th>Bike</th>
              <th>Email</th>
              <th>Phone</th>
              
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {currentBookings.length > 0 ?
              currentBookings.map((item,index)=>(
                <tr key={item.id}>
                  <td>{firstIndex + index + 1}</td>
                  <td>{item.customerName}</td>
                  <td>{item.bikeName}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                 
                  <td>
                    <button onClick={()=>removeBooking(item.id)}
                      className="btn btn-danger">
                      <IoTrashBinSharp/>
                    </button>
                  </td>
                </tr>
              ))
              :
              <tr>
                <td colSpan="7" className="text-center">
                  NO BOOKINGS AVAILABLE
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 &&
        <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
          <button
            className="btn btn-dark"
            disabled={currentPage === 1}
            onClick={()=>setCurrentPage(currentPage-1)}>
            Previous
          </button>

          {Array.from({length:totalPages},(_,index)=>(
            <button
              key={index}
              className={`btn ${currentPage === index+1 ? 'btn-warning' : 'btn-outline-dark'}`}
              onClick={()=>setCurrentPage(index+1)}>
              {index+1}
            </button>
          ))}

          <button
            className="btn btn-dark"
            disabled={currentPage === totalPages}
            onClick={()=>setCurrentPage(currentPage+1)}>
            Next
          </button>
        </div>
      }
    </div>
  )
}

export default Saved

