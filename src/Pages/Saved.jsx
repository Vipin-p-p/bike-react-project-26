import React, { useEffect, useState } from 'react'
import { getAllBookingsApi, deleteBookingApi } from '../service/apiService'
import { IoTrashBinSharp } from 'react-icons/io5'
import { toast } from 'react-toastify'

function Saved() {

  const [allBookings, setAllBookings] = useState([])

  useEffect(() => {
    getBookings()
  }, [])

  const getBookings = async () => {
    try {
      const response = await getAllBookingsApi()
      setAllBookings(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const removeBooking = async (id) => {
    if (confirm("Do you want to delete this booking?")) {
      try {
        const response = await deleteBookingApi(id)
        if (response.status === 200) {
          toast.success("Booking Deleted")
          getBookings()
        }
      } catch (error) {
        toast.error("Unable to delete booking")
      }
    }
  }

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
              {/* <th>Status</th> */}
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {allBookings.length > 0 ?
              allBookings.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.customerName}</td>
                  <td>{item.bikeName}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>
                    {/* <span className="badge bg-warning text-dark">
                      {item.status}
                    </span> */}
                  </td>
                  <td>
                    <button onClick={() => removeBooking(item.id)}
                      className="btn btn-danger">
                      <IoTrashBinSharp />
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
    </div>
  )
}

export default Saved