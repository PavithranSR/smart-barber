import React from 'react'
import Nav from '../user/component/navbar/page'
import Homee from '../user/component/home/page'
import Footerr from '../user/component/footer/page'
import Services from '../admin/component-1/services/page'


export default function page() {
  return (
    <div>
      <Nav />
      <Homee />
      <Services />
      <Footerr />
    </div>
  )
}
