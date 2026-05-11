import React from 'react'
import Nav from './user/component/navbar/page'
import Homee from './user/component/home/page'
import Footerr from './user/component/footer/page'
import Services from './user/component/services/page'
import About from './user/component/about/page'

export const dynamic = "force-dynamic";

export default function page() {
  return (
    <div>
      <Nav/>
      <Homee />
      <Services />
      <About/>
      <Footerr/>
    </div>
  )
}
