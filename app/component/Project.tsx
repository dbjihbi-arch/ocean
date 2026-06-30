import React, { FC } from 'react'

interface ProjectProps {
    imageUrl: string,
    name: string,
    description: string,
    link: string,
}

const Project: FC<ProjectProps> = ({imageUrl, name, description, link}) => {
  return (
    <div>
        <img src={imageUrl} className="rounded-[5px] " />
        <h1 className=" mt-5 text-propeleOpacity text-2xl">{name}</h1>
        <p className="text-textParagraph mb-3">{description}</p>
        <a href={link} target="_blank" className="bg-propele text-propeleOpacity rounded-[10px] px-3 py-1" >Open Project</a>
    </div>
  )
}

export default Project
