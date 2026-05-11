import React from 'react'

import OwnerAppointments from './admin/notifications/page'
import AppointmentsPage from './admin/appointments/page'

import Book from './user/book/page'


export default function app() {
  return (
    <div>
     
      <OwnerAppointments />
      
      <AppointmentsPage />
      
      <Book />
    </div>
  )
}
