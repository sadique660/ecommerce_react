import React from 'react'
import my_image from '../../assets/images/my_image.jpg'
const UserAvatarImage = (props) => {
  return (
    
      <div className={`userImg ml-2 ${props.lg=== true && 'lg' }`}>
                        <span className='rounded-circle mt-0'>
                          <img src={props.img} />
                        </span>
           </div>
    
  )
}

export default UserAvatarImage
