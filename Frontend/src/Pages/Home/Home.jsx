import React from 'react'
import Herosection from '../../Components/Herosection/Herosection'
import HomeTwo from '../../Components/HomeTwo/HomeTwo'
import HomeThree from '../../Components/HomeThree/HomeThree'
import HomeFour from '../../Components/HomeFour/HomeFour'
import HomeFive from '../../Components/HomeFive/HomeFive'
import HomeSix from '../../Components/HomeSix/HomeSix'
import HomeFaq from '../../Components/HomeFaq/HomeFaq'

const Home = () => {
  return (
    <div>
      <Herosection/>
      <HomeTwo/>
      <HomeThree/>
      <HomeFour/>
      <HomeFive/>
      <HomeSix/>
      <HomeFaq/>
    </div>
  )
}

export default Home