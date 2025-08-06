import React from 'react'

export const About = () => {
  return (
    <div className='about' style={{ display: "flex", justifyContent: "center", alignItems: "center", margin: "auto", padding: "20px" }}>
      <p style={{ fontSize: "20px" }}>Blood donation is crucial for saving lives and maintaining public health. It supports a wide range of medical needs, including surgeries, cancer treatments, and managing chronic illnesses. Regular blood donations ensure a consistent and safe blood supply, particularly for those with specific medical conditions requiring ongoing transfusions. </p>
      <img src='https://content.health.harvard.edu/wp-content/uploads/2023/08/b0dc8f35-3126-4eae-b575-38285553c9a4.jpg' style={{ width: "600px", height: "550px", borderRadius: "20px", margin: "10px" }} />
    </div>
  )
}
