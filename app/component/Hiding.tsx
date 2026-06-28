import React, { FC } from 'react'

interface HidingProps{
    title: string,
}

const Hiding: FC<HidingProps> = ({title}) => {
  return (
    <h1 data-aos="fade-up"
     data-aos-duration="3000" className=" bg-clip-text text-transparent bg-gradient-to-t from-propeleOpacity to-propele text-3xl sm:text-4xl lg:text-5xl">
      {title}
    </h1>
  )
}

export default Hiding


