// import React from 'react'
// import { FaInstagram, FaFacebook, FaWhatsapp, FaMotorcycle } from 'react-icons/fa'
// import { MdOutlineEmail } from 'react-icons/md'

// function Footer() {
//   return (
//     <div className="container-fluid bg-dark text-light p-5">
//       <div className="row">
//         <div className="col-lg-4">
//           <h3 className="text-warning">
//             <FaMotorcycle/> VINTAGE RIDES
//           </h3>
//           <p className="mt-3">Experience the freedom of the road with our premium motorcycle collection. Find your perfect ride and make every journey unforgettable.</p>
//         </div>

//         <div className="col-lg-4">
//           <h4 className="text-warning">Quick Links</h4>
//           <p>Home</p>
//           <p>Explore Bikes</p>
//           <p>My Bookings</p>
//         </div>

//         <div className="col-lg-4">
//           <h4 className="text-warning">Contact Us</h4>
//           <p><MdOutlineEmail/> vintagerides@gmail.com</p>
//           <p>+91 9090909090</p>
//           <div className="fs-4">
//             <FaInstagram/>
//             <FaFacebook className="mx-4"/>
//             <FaWhatsapp/>
//           </div>
//         </div>
//       </div>

//       <hr/>
//       <p className="text-center mb-0">© 2026 Vintage Rides. Ride Beyond Ordinary.</p>
//     </div>
//   )
// }

// export default Footer


import React from 'react'
import { FaInstagram, FaFacebook, FaWhatsapp, FaMotorcycle } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className="container-fluid bg-dark text-light px-3 px-md-5 py-5">

      <div className="row gy-4 text-center text-md-start">

        {/* Brand */}

        <div className="col-12 col-md-4">
          <h3 className="text-warning">
            <FaMotorcycle/> VINTAGE RIDES
          </h3>

          <p className="mt-3">
            Experience the freedom of the road with our premium
            motorcycle collection. Find your perfect ride and
            make every journey unforgettable.
          </p>
        </div>

        {/* Quick Links */}

        <div className="col-12 col-md-4">
          <h4 className="text-warning">Quick Links</h4>

          <p>
            <Link to="/" className="text-light text-decoration-none">Home</Link>
          </p>

          <p>
            <Link to="/bikes" className="text-light text-decoration-none">Explore Bikes</Link>
          </p>

          <p>
            <Link to="/all-bookings" className="text-light text-decoration-none">My Bookings</Link>
          </p>
        </div>

        {/* Contact */}

        <div className="col-12 col-md-4">
          <h4 className="text-warning">Contact Us</h4>

          <p className="text-break">
            <MdOutlineEmail/> vintagerides@gmail.com
          </p>

          <p>+91 9876543210</p>

          <div className="fs-4">
            <FaInstagram/>
            <FaFacebook className="mx-4"/>
            <FaWhatsapp/>
          </div>
        </div>

      </div>

      <hr className="border-light"/>

      <p className="text-center mb-0 small">
        © 2026 Vintage Rides. Ride Beyond Ordinary.
      </p>

    </div>
  )
}

export default Footer