import React, { useState } from 'react'
import '../selectDropDown/Select.css'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ClickAwayListener from '@mui/material/ClickAwayListener';



const Select = (props) => {

  const [isOpenSelect, setIsOpenSelect]= useState(false);
  const [selectedIndex, setSelectedIndex]= useState(0);
  const [selectedItem, setSelectedItem]= useState(props.placeholder);
  const [listData, setListData]=useState(props.data)
  const [listData2, setListData2]=useState(props.data)

  const openSelect=()=>{
    setIsOpenSelect(! isOpenSelect);
  }
  const closeSelect=(index, item)=>{
    setSelectedIndex(index);
    setSelectedItem(item);
    setIsOpenSelect(false);
  }

  const filterList=(e)=>{
      const keyword = e.target.value.toLowerCase();
      const list = listData2.filter((item)=>{
        return item.toLowerCase().includes(keyword);
      })
      
      /* Removing Duplicate data from array */
      const list2 = list.filter((item, index)=>list.indexOf(item)===index);
      setListData(list2)
  }

  return (
    <ClickAwayListener onClickAway={()=>setIsOpenSelect(false)}>
      <div className="selectDrop cursor position-relative">
        {props.icon}
        
      <span className='openSelect' onClick={openSelect}>{selectedItem.length>14 ? selectedItem.substr(0,14)+'...' : selectedItem} 
        <KeyboardArrowDownIcon className='arrow'/></span>
      {
        isOpenSelect===true &&
        <div className='selectDrop1'>
          <div className="serachField">
            <input type="text" placeholder='Search Here...' onChange={filterList} />
        
          </div>
           <ul className='searchResults'>
            <li key={0} onClick={()=>closeSelect(0,props.placeholder)} className={`$(selectedIndex===0 ? 'active' : '')`}>{props.placeholder}</li>
            {
               listData.map((item, index)=>{
                  return(
                    <li key={index+1} onClick={()=>closeSelect(index+1,item)} className={`$(selectedIndex===index+1 ? 'active' : '')`}>{item}</li>
                  )
               })
              
            }
           

            
           </ul>
      
        </div>
      }
     
        

    </div>
    </ClickAwayListener>
  )
}

export default Select
