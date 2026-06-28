import React, { FC } from 'react'

interface ProjectProps {
    imageUrl: string,
    name: string,
    description: string,
}

const Project: FC<ProjectProps> = ({imageUrl, name, description}) => {
  return (
    <div>
        <img src={imageUrl} className="rounded-[5px] " />
        <h1 className=" mt-5 text-propeleOpacity text-2xl">{name}</h1>
        <p className="text-textParagraph">{description}</p>
    </div>
  )
}

export default Project
