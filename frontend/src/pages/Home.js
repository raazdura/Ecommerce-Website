import React from 'react'
import CategoryList from '../components/CategoryList'
import BannerProduct from '../components/BannerProduct'
import HorizontalCardProduct from '../components/HorizontalCardProduct'
import VerticalCardProduct from '../components/VerticalCardProduct'

const Home = () => {
  return (
    <div>
      <BannerProduct/>
      <CategoryList/>

      <HorizontalCardProduct category={"airpodes"} heading={"Top's Airpodes"}/>
      <HorizontalCardProduct category={"watches"} heading={"Popular's Watches"}/>
      <HorizontalCardProduct category={"mobiles"} heading={"Mobiles"}/>
      <HorizontalCardProduct category={"Mouse"} heading={"Mouse"}/>
      <HorizontalCardProduct category={"televisions"} heading={"Televisions"}/>
      <HorizontalCardProduct category={"camera"} heading={"Camera & Photography"}/>
      <HorizontalCardProduct category={"earphones"} heading={"Wired Earphones"}/>
      <HorizontalCardProduct category={"speakers"} heading={"Bluetooth Speakers"}/>
      <HorizontalCardProduct category={"refrigerator"} heading={"Refrigerator"}/>
      <HorizontalCardProduct category={"trimmers"} heading={"Trimmers"}/>
    </div>
  )
}

export default Home