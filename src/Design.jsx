import React from 'react'
import DesignDash from './DesignCom/DesignDash'
import Dashend from './DesignCom/Dashend'
import DesignSide from './DesignSide'


function Design() {
  return (
    <div style={{display:"flex",marginLeft:'220px'}}>
      <DesignSide/>
      <DesignDash/>
      <Dashend/>
    </div>
  )
}

export default Design
