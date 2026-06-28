import React, { FC } from 'react'

interface BlogComProps{
    imageUel: string,
    name: string,
    description: string,
}

const BlogCom: FC<BlogComProps> = ({imageUel, name, description}) => {
  return (
    <div className=" flex items-center">
    <div>
    <img src={imageUel} className=" px-4 md:my-5" />
    </div>
    <div>
    <h1 className="text-propeleOpacity text-2xl">{name}</h1>
    <p className="text-textParagraph">{description}</p>
    <p className="text-textParagraph pt-3">June 29-2026</p>
    </div>
    </div>
  )
}

export default BlogCom
