import React, { FC } from 'react'

interface BlogComProps{
    imageUel: string,
    name: string,
    description: string,
    link: string,
}

const BlogCom: FC<BlogComProps> = ({imageUel, name, description, link}) => {
  return (
    <div className=" flex items-center">
    <div>
    <img src={imageUel} className=" px-4 md:my-5" />
    </div>
    <div>
    <h1 className="text-propeleOpacity text-2xl">{name}</h1>
    <p className="text-textParagraph">{description}</p>
    <p className="text-textParagraph pt-3 mb-1">June 29-2026</p>
    <a href={link} className="bg-propele text-propeleOpacity px-[8px] py-[2px] hover:bg-purple-800 transition-all rounded-[5px]">Rede More</a>
    </div>
    </div>
  )
}

export default BlogCom
