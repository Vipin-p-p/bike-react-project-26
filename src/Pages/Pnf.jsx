import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className="d-flex justify-content-center align-items-center flex-column"
      style={{height:'80vh'}}>

      <h1 className="display-1 fw-bold text-warning">404</h1>
      <h2>PAGE NOT FOUND</h2>
      <p className="text-secondary">Looks like you took the wrong road.</p>

      <Link to="/" className="btn btn-dark mt-3">
        BACK TO HOME
      </Link>
    </div>
  )
}

export default Pnf