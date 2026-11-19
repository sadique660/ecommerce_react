import React from 'react'
import { IoMdSearch } from "react-icons/io";

const SearchBox = () => {
  return (
    <div className='searchbox position-realtive d-flex align-items-center'>
        <IoMdSearch className='mr-2'/>
    <input type='text' placeholder='Search Here...'/>
    </div>
  )
}

export default SearchBox