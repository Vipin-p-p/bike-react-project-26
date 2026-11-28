import React from 'react'
import { FaInstagram, FaFacebook, FaWhatsapp, FaMotorcycle } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'

function Footer() {
  return (
    <div className="container-fluid bg-dark text-light p-5">
      <div className="row">
        <div className="col-lg-4">
          <h3 className="text-warning">
            <FaMotorcycle/> VINTAGE RIDES
          </h3>
          <p className="mt-3">
            Experience the freedom of the road with our premium
            motorcycle collection. Find your perfect ride and
            make every journey unforgettable.
          </p>
        </div>

        <div className="col-lg-4">
          <h4 className="text-warning">Quick Links</h4>
          <p>Home</p>
          <p>Explore Bikes</p>
          <p>My Bookings</p>
        </div>

        <div className="col-lg-4">
          <h4 className="text-warning">Contact Us</h4>
          <p><MdOutlineEmail/> vintagerides@gmail.com</p>
          <p>+91 9876543210</p>
          <div className="fs-4">
            <FaInstagram/>
            <FaFacebook className="mx-4"/>
            <FaWhatsapp/>
          </div>
        </div>
      </div>

      <hr/>
      <p className="text-center mb-0">
        © 2026 Vintage Rides. Ride Beyond Ordinary.
      </p>
    </div>
  )
}

export default Footer