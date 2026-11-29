import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>

      {/* Landing */}

      <div style={{ height: "100vh", backgroundImage: 'url(https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2000)', backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }} className='d-flex justify-content-center align-items-center'>
        <div style={{ backgroundColor: "rgba(0,0,0,0.55)" }} className='text-center rounded p-5 w-50 text-light'>
          <h1 className='display-4 fw-bold'> EXPERIENCE THE FREEDOM OF THE OPEN ROAD</h1>
          <p className='fs-5 my-4'>Discover legendary motorcycles and enjoy unforgettable rides.Your next adventure starts here.</p>

          <Link to={'/bikes'} style={{ backgroundColor: "#b68c63" }} className='btn text-light px-4 py-2'>Explore Bikes</Link>
        </div>
      </div>


      {/* About */}

      <div className='container my-5'>
        <h1 className='text-center my-5'>About Vintage Rides</h1>
        <div className='row align-items-center'>
          <div className='col-lg-1'></div>
          <div className='col-lg-5'>

            <p style={{ textAlign: "justify", fontSize: "20px" }}> Vintage Rides is your destination for discovering and experiencing premium motorcycles. We bring together iconic designs, powerful performance and the spirit of adventure.</p>

            <p style={{ textAlign: "justify", fontSize: "20px" }}>Whether you love classic motorcycles or modern superbikes, our collection offers something special for every motorcycle enthusiast.</p>

            <p style={{ textAlign: "justify", fontSize: "20px" }}>Explore our collection, choose your favourite motorcycle and book your ride easily through our platform.</p>

            <p style={{ textAlign: "justify", fontSize: "20px" }}>Our mission is to make every ride memorable with quality bikes and a smooth booking experience.</p>

          </div>
          <div className='col-lg-1'></div>
          <div className='col-lg-5'>
            <img style={{ height: "75%" }} className='img-fluid my-4 rounded' src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000" alt="Vintage Motorcycle" />
          </div>
        </div>
      </div>


      {/* Second Background Image */}

      <div style={{ height: "100vh", backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1673483274179-fa70dd117310?q=80&w=1269&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)', backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }} className='d-flex justify-content-center align-items-center'>
        <div style={{ backgroundColor: "rgba(0,0,0,0.45)" }} className='text-center text-light p-5 rounded'>
          <h1 className='display-4 fw-bold'>RIDE BEYOND LIMITS </h1>
          <p className='fs-4'>Every motorcycle has a story. Make yours unforgettable.</p>
        </div>
      </div>


      {/* Testimony */}

      <div className='container my-5'>
        <h1 className='text-center my-5'>Customer Reviews</h1>
        <div className='row align-items-center'>
          <div className='col-lg-1'></div>
          <div className='col-lg-5 text-start'>
            <h1>Trusted By Motorcycle Lovers</h1>
            <div className='fs-5 mt-5'>

              <p style={{ textAlign: "justify" }}> At Vintage Rides, we believe every journey should be an unforgettable experience. Our motorcycles are selected to bring excitement and freedom to every rider.
              </p>

              <p style={{ textAlign: "justify" }}> Our customers love the collection, easy booking process and the experience of riding their favourite motorcycles.
              </p>

              <p style={{ textAlign: "justify" }}>Join our community of motorcycle lovers and discover the joy of every ride.
              </p>

            </div>

          </div>
          <div className='col-lg-1'></div>
          <div className='col-lg-5'>
            <div className='row'>
              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300" alt="Customer"
                />
              </div>

              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300" alt="Customer"
                />
              </div>

              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300" alt="Customer"
                />
              </div>
              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300" alt="Customer"
                />
              </div>

              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300" alt="Customer"
                />
              </div>

              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300" alt="Customer"
                />
              </div>

              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300" alt="Customer" />
              </div>

              <div className="col-md-3">
                <img style={{ height: "100px", width: "100%", objectFit: "cover" }} className='img-fluid my-3 rounded' src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300" alt="Customer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home