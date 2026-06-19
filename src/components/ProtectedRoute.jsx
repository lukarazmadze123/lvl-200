import React from 'react'
import { Outlet, Navigate } from 'react-router-dom';
import Login from './Login'

export default function ProtectedRouter({user}) {
  if(user){
    return <Outlet />
  }else{
    return <Navigate to='/login' replace />
  }

}