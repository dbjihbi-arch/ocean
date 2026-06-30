import React from 'react'
import BlogCom from './BlogCom'

function Blog() {
  return (
    <section id="blog">
        <div>
            <p className="text-propele text-center mt-50 pt-25">Blog</p>
            <h1 className="text-propeleOpacity text-center text-3xl">Latest Articles</h1>
            <p className="text-textParagraph text-center mb-10">Thoughts on devlopment, design and technology</p>

        <div className="grid px-2 sm:px-0 grid-cols-1 lg:grid-cols-2 gap-2 max-w-90 sm:max-w-100 gap-y-4 md:max-w-170 lg:max-w-260 mx-auto ">
        <div data-aos="zoom-in-right" className=" pb-2 bg-backgroundCard rounded-2xl border-[2px] border-borderCard">
            <BlogCom imageUel="/next.js.jpg" name="Getting Started with Next.js 14" description="
            A begiier's guide to Next.js 14, exploring its powerful
            features to buolld fast, SEO-friendly websites" link="/blog/my-first1"/>
        </div>

        <div data-aos="zoom-in-left" className=" pb-2 bg-backgroundCard rounded-2xl border-[2px] border-borderCard">
            <BlogCom imageUel="/typeScript.jpg" name="TypeScript Tips for Better Code" description="
            Improve your code quality and write error-free 
            applications with these smart TypeScript tips and tricks" link="/blog/my-first2"/>
        </div>

        <div data-aos="zoom-in-right"  className=" pb-2 bg-backgroundCard rounded-2xl border-[2px] border-borderCard">
            <BlogCom imageUel="/tailwind.css.jpg" name="Mastering Tailwind CSS" description="
            Design and style your website interfaces
            effortlessly and at lightning speed using Tailwind's utility classes"  link="/blog/my-first3"/>
        </div>

        </div>
        </div>
    </section>
  )
}

export default Blog
