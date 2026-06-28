import React, { FC } from 'react'

interface CardSkilsProps{
    name: string,
}

const CardSkils: FC<CardSkilsProps> = ({name}) => {
  return (
    <div>
    <p className="text-propeleOpacity">{name}</p>
    </div>
  )
}

export default CardSkils

