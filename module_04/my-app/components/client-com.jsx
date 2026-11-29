"use client";
import React, { useState } from 'react'

const ClientComp = () => {
    const [username , setUsername] = useState("Suraj")
  return (
    <div>
        {username}
        <button onClick={()=>setUsername("Karan")}>Change Name</button>
    </div>
  )
}

export default ClientComp