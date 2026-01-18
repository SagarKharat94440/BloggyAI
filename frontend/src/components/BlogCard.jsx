import React from 'react'
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets'

const stripHtml = (html) => {
  if(!html) return '';
  return html.replace(/<[^>]+>/g, '');
}

const BlogCard=({blog})=> {
    const { title, description, category, image, _id}= blog;
    const previewText = stripHtml(description);
    const safeImage = image || assets.blog_pic_1;
    const navigate= useNavigate()
  return (
    <div onClick={()=>navigate(`/blog/${_id}`)} className='w-full rounded-lg overflow-hidden shadow hover:scale-102 hover:shadow-primary/25 duration-300 cursor-pointer'>
        <img src={safeImage} alt='' className='aspect-video'/>
        <span className='ml-5 mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs'>
         {category}
        </span>       
        <div className='p-5'>
          <h5 className='mb-2 font-medium text-gray-900'>{title}</h5> 
          <p className='mb-3 text-xs text-gray-600' >{previewText.slice(0,120)}</p>
        </div>
    </div>
  )
}

export default BlogCard