
import React from 'react'
import { Link } from 'react-router-dom'
import { FaStar, FaMotorcycle, FaTags, FaHeadset } from 'react-icons/fa'

function Home() {
  return (
    <div>

      {/* Landing Section */}

      <div
        style={{
          minHeight: "100vh",
          backgroundImage: 'url(https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2000)',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
        className='d-flex justify-content-center align-items-center py-5 px-3'>
        <div style={{ backgroundColor: "rgba(0,0,0,0.55)" }} className='text-center rounded p-3 p-md-5 w-100 text-light'>
          <h1 className='display-4 fw-bold'>EXPERIENCE THE FREEDOM OF THE OPEN ROAD</h1>
          <p className='fs-5 my-4'>Discover legendary motorcycles and enjoy unforgettable rides. Your next adventure starts here.</p>
          <Link to={'/bikes'} style={{ backgroundColor: "#b68c63" }} className='btn text-light px-4 py-2'>Explore Bikes</Link>

        </div>
      </div>


      {/* About Section */}

      <div className='container my-5'>
        <h1 className='text-center my-5'>About Vintage Rides</h1>
        <div className='row align-items-center'>
          <div className='col-12 col-lg-6 px-3 px-md-4'>
            <p style={{ textAlign: "justify" }} className='fs-5'>Vintage Rides is your destination for discovering and experiencing premium motorcycles. We bring together iconic designs, powerful performance and the spirit of adventure.</p>
            <p style={{ textAlign: "justify" }} className='fs-5'>Whether you love classic motorcycles or modern superbikes, our collection offers something special for every motorcycle enthusiast.</p>
            <p style={{ textAlign: "justify" }} className='fs-5'>Explore our collection, choose your favourite motorcycle and book your ride easily through our platform.</p>
            <p style={{ textAlign: "justify" }} className='fs-5'>Our mission is to make every ride memorable with quality bikes and a smooth booking experience.</p>

          </div>

          <div className='col-12 col-lg-6 mt-4 mt-lg-0'>
            <img
              className='img-fluid w-100 rounded'
              src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000"
              alt="Vintage Motorcycle" />

          </div>
        </div>
      </div>


      {/* Second Background  */}

      <div style={{ height: "100vh", backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1673483274179-fa70dd117310?q=80&w=1269&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)', backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }} className='d-flex justify-content-center align-items-center'>
        <div style={{ backgroundColor: "rgba(0,0,0,0.45)" }} className='text-center text-light p-5 rounded'>
          <h1 className='display-4 fw-bold'>RIDE BEYOND LIMITS </h1>
          <p className='fs-4'>Every motorcycle has a story. Make yours unforgettable.</p>
        </div>
      </div>





      {/* Why Choose Vintage Rides */}

      <div className='container my-5'>
        <h1 className='text-center fw-bold'>Why Choose Vintage Rides?</h1>
        <p className='text-center text-muted mb-5'>Discover the difference and make every journey special.</p>
        <div className='row g-4'>
          <div className='col-12 col-md-4'>
            <div className='card shadow text-center p-4 h-100 border-0'>
              <FaMotorcycle className='fs-1 text-warning mx-auto mb-3' />
              <h4>Premium Collection</h4>
              <p className='text-muted'>Explore a wide collection of classic motorcycles and modern superbikes for every riding enthusiast.</p>
            </div>
          </div>
          <div className='col-12 col-md-4'>
            <div className='card shadow text-center p-4 h-100 border-0'>
              <FaTags className='fs-1 text-warning mx-auto mb-3' />
              <h4>Best Prices</h4>
              <p className='text-muted'>Enjoy affordable booking prices and discover your favourite motorcycles without compromising quality.</p>
            </div>
          </div>
          <div className='col-12 col-md-4'>
            <div className='card shadow text-center p-4 h-100 border-0'>
              <FaHeadset className='fs-1 text-warning mx-auto mb-3' />
              <h4>Easy Booking</h4>
              <p className='text-muted'>Experience a simple and smooth booking process with an easy-to-use platform.</p>
            </div>
          </div>

        </div>

      </div>


      {/* Customer Reviews */}

      <div className='container my-5'>
        <h1 className='text-center fw-bold'>Customer Reviews</h1>
        <p className='text-center text-muted mb-5'>What motorcycle lovers say about Vintage Rides.</p>
        <div className='row g-4'>
          <div className='col-12 col-md-4'>
            <div className='card shadow p-4 h-100 border-0'>
              <div className='text-warning mb-3'>
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className='text-muted'>“Amazing collection of motorcycles! The booking process was simple and the overall experience was excellent.”</p>
              <h5 className='mt-auto mb-0'>Arjun Kumar</h5>
              <small className='text-muted'>Bike Enthusiast</small>
            </div>
          </div>
          <div className='col-12 col-md-4'>
            <div className='card shadow p-4 h-100 border-0'>
              <div className='text-warning mb-3'>
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className='text-muted'>“I really enjoyed exploring the bikes. The website is easy to use and the design looks fantastic.”</p>
              <h5 className='mt-auto mb-0'>Rahul Menon</h5>
              <small className='text-muted'>Motorcycle Lover</small>
            </div>
          </div>
          <div className='col-12 col-md-4'>
            <div className='card shadow p-4 h-100 border-0'>
              <div className='text-warning mb-3'>
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className='text-muted'>“A great platform for motorcycle lovers. The bike details and booking features make everything convenient.”</p>
              <h5 className='mt-auto mb-0'>Vishnu Raj</h5>
              <small className='text-muted'>Adventure Rider</small>
            </div>
          </div>


        </div>

      </div>

    </div>


  )
}

export default Home

