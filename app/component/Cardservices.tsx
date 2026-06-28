import React, { FC } from 'react'

interface CardservicesProps {
  title:string,
  description:string,
}

const Cardservices: FC<CardservicesProps> = ({title, description}) => {
  return (
    <div>
      <h1 className=" text-propeleOpacity mt-10 mb-4  mx-5 text-2xl">{title}</h1>
      <p className=" text-textParagraph mb-10 mx-5">{description}</p>
    </div>
  )
}

export default Cardservices

