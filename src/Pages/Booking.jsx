import React,{useEffect,useState} from 'react'
import { useParams,useNavigate } from 'react-router-dom'
import { TextField,Button } from '@mui/material'
import { viewBikeApi,addBookingApi } from '../service/apiService'
import { toast } from 'react-toastify'

function Booking() {

  const {id} = useParams()
  const navigate = useNavigate()

  const [bike,setBike] = useState({})
  const [booking,setBooking] = useState({
    customerName:'',
    email:'',
    phone:'',
    startDate:'',
    endDate:''
  })

  useEffect(()=>{
    getBike()
  },[id])

  const getBike = async () => {
    const response = await viewBikeApi(id)
    setBike(response.data)
  }

  const handleBooking = async () => {
    const {customerName,email,phone,startDate,endDate} = booking

    if(customerName && email && phone && startDate && endDate) {
      try {
        const response = await addBookingApi({
          ...booking,
          bikeId:id,
          bikeName:bike.name,
          price:bike.price,
          status:'Pending'
        })

        if(response.status === 201) {
          toast.success("Booking Submitted Successfully")
          navigate('/all-bookings')
        }
      } catch(error) {
        toast.error("Booking Failed")
      }
    } else {
      toast.warning("Please complete all details")
    }
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 shadow rounded p-4">

          <h2 className="text-center fw-bold">BOOK YOUR RIDE</h2>
          <h5 className="text-center text-warning my-3">{bike.name}</h5>

          <TextField fullWidth label="Customer Name" className="mb-3"
            onChange={e=>setBooking({...booking,customerName:e.target.value})}/>

          <TextField fullWidth label="Email" className="mb-3"
            onChange={e=>setBooking({...booking,email:e.target.value})}/>

          <TextField fullWidth label="Phone Number" className="mb-3"
            onChange={e=>setBooking({...booking,phone:e.target.value})}/>

          <label className="form-label">Start Date</label>
          <input type="date" className="form-control mb-3"
            onChange={e=>setBooking({...booking,startDate:e.target.value})}/>

          <label className="form-label">End Date</label>
          <input type="date" className="form-control mb-3"
            onChange={e=>setBooking({...booking,endDate:e.target.value})}/>

          <h5 className="text-warning">₹{bike.price} / Day</h5>

          <Button fullWidth variant="contained"
            sx={{background:'#d69e36',mt:2}}
            onClick={handleBooking}>
            CONFIRM BOOKING
          </Button>

        </div>
      </div>
    </div>
  )
}

export default Booking