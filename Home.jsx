import React from 'react'

export const Home = () => {
  return (
    <div className='main'>
      <h1>Welcome to Blood Donation Camp</h1>
      <p>Your Donation can save lives. Join our campaign now!</p>
      <div id="carouselExampleAutoplaying" className="carousel slide slides" data-bs-ride="carousel">
        <div className="carousel-inner" >
          <div className="carousel-item active" >
            <img src="https://surgmedia.com/wp-content/uploads/2020/10/2171-blood-donation.jpg" alt='blooddonation' className="rounded mx-auto d-block w-50 h-50" />
          </div>
          <div className="carousel-item">
            <img src="https://brocku.ca/brock-news/wp-content/uploads/2017/01/BLOOD-DONATION-1600x1066.jpg?x56978" alt='blooddonation' className="rounded mx-auto d-block w-50 h-50" />
          </div>
          <div className="carousel-item" >
            <img src="https://assets.bwbx.io/images/users/iqjWHBFdfxIU/ieufdGGaWGTQ/v0/1200x800.jpg" alt='blooddonation' className="rounded mx-auto d-block w-50 h-50" />
          </div>
        </div>
        <button className="carousel-control-prev w-50" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next w-50" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  )
}
