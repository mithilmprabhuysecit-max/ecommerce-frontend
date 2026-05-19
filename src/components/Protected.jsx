import React, { Children } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Protected = ({children}) => {

    const isLoggedin = JSON.parse(localStorage.getItem("login") )
    if(!isLoggedin){
        return <Navigate to="/" replace />
    }
  return children
}

export default Protected
