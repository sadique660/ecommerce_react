import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
//import {useProductContext} from '../../context/ProductContext-copy'

const API = "https://ecommerce-backend-3mc5.onrender.com/api/products";
//const API = "http://localhost:4000/products";
//const API ="https://api.escuelajs.co/api/v1/products"
const SingleProducts = (props) => {
    const {getSingleProduct, isSingleLoading, singleProduct} = useProductContext();
    const [productData, setProductData] = useState([]);
    
    console.log(singleProduct);
    const {id} = useParams();
    //console.log(id);

    useEffect(()=>{
        scrollTo(0,0);
       // getSingleProduct(`${API}/${id}`)
       setProductData(props.productData)
    },[])


  return (
    <div>
     <h1>{productData.productList.name}</h1> 
     <h2>{productData.productList.description}</h2> 
       
     

    </div>
  )
}

export default SingleProducts
