import React from 'react'

export const Register = () => {
  return (
    <div className='register'>
      <h1 style={{ color: "red", textAlign: "left", marginLeft: "200px" }}>Register Now</h1>
      <h3 style={{ color: "red", textAlign: "left", marginLeft: "200px" }}>Make a Difference!</h3>
      <form>
        <div className='column' style={{ width: "600px", margin: "20px", padding: "20px" }}>
          <div className='row'>
            <label style={{ marginTop: "10px" }}>Name: </label>
            <input type='text' />
          </div>
          <div className='row'>
            <label style={{ marginTop: "10px" }}>Email: </label>
            <input type='email' />
          </div>
          <div className='row'>
            <label style={{ marginTop: "10px" }}>Phone Number: </label>
            <input type='number' />
          </div>
          <div className='row'>
            <label style={{ marginTop: "10px" }}>Blood Type: </label>
            <input type='text' />
          </div>
          <div className='row'>
            <label style={{ marginTop: "10px" }}>Address: </label>
            <input type='text' />
          </div>
          <button type='sumbit' style={{ margin: "10px", padding: "10px", borderRadius: "20px", backgroundColor: "red", color: "white" }}>Submit</button>
        </div>
      </form>
    </div>
  )
}
