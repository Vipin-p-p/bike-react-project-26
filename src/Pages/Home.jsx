import React from 'react'
import { Link } from 'react-router-dom'
import {  FaArrowRight } from 'react-icons/fa'

function Home() {
  return (
    <div>
      <div className="container-fluid p-5 text-light"
        style={{
          background: 'linear-gradient(90deg,#111827,#343434)',
          minHeight: '550px',
          display: 'flex',
          alignItems: 'center'
        }}>

        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <p className="text-warning fw-bold">
                PREMIUM MOTORCYCLE RENTALS
              </p>

              <h1 className="display-2 fw-bold">
                FIND YOUR <span className="text-warning">PERFECT</span> RIDE.
              </h1>

              <p className="fs-5 text-secondary">
                Discover premium motorcycles and experience
                the freedom of every journey.
              </p>

              <Link to="/bikes" className="btn btn-warning btn-lg mt-3">
                EXPLORE BIKES <FaArrowRight />
              </Link>
            </div>

            <div className="col-lg-5 text-center mt-4">
              <div className="mt-4">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNoqFhee4HS2iRXbY2V-7ioTEtScI3zs7MqvCIk6_upphu3kf5705TuaHn&s=10"
                  alt="Premium Motorcycle"
                  className="img-fluid rounded-4 shadow-lg"
                  style={{
                    width: "100%",
                    maxHeight: "450px",
                    objectFit: "cover"
                  }}
                />
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="container text-center py-5">
        <h2 className="fw-bold">WHY VINTAGE RIDES?</h2>
        <p className="text-secondary">Your journey starts with the right motorcycle.</p>

        <div className="row g-4 mt-3">
          <div className="col-md-4">
            <div className="shadow rounded p-4 h-100">
              <h3 className="text-warning">01</h3>
              <h4>Premium Collection</h4>
              <p>Explore carefully selected motorcycles.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="shadow rounded p-4 h-100">
              <h3 className="text-warning">02</h3>
              <h4>Easy Booking</h4>
              <p>Book your favourite bike in a few steps.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="shadow rounded p-4 h-100">
              <h3 className="text-warning">03</h3>
              <h4>Best Experience</h4>
              <p>Enjoy every kilometre of your journey.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home