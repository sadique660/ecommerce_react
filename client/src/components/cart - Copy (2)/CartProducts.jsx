import React, { useContext } from 'react'
import { CartContext } from '../../context/CartContext';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import './CartProducts.css'
import { Link } from 'react-router-dom';
import Rating from '@mui/material/Rating';


const CartProducts = ({product}) => {
     const {cart, dispatch} = useContext(CartContext);
     const quantity = 1
     const Increase=(id)=>{
        const Index = cart.findIndex(p => p.id === id)
        console.log(cart[Index])
        if(cart[Index].quantity < 10 ){
            dispatch({type:"Increase", id})
            console.log("Hello "+id)
        }

    }
    const Decrease=(id)=>{
        const Index = cart.findIndex(p => p.id === id)
        if(cart[Index].quantity > 1 ){
            dispatch({type:"Decrease", id})
        }

    }
  return (
    <div className=''>
        {
            /*
            <div className='imgWrapper'>
            <Link to={`/product/details/${product.id}`}>
        <img src={product.images[0]} alt="" className='image' />
        </Link>
        </div>
        
        <div className="detail ">
            <h6>{product.name}</h6>
            <h6 className='description fs-12' >{product.description.substr(0,120)+'...'}</h6>
            <span className='d-flex'><h5 >Rs.{product.discountPrice}</h5> <h5 className='mr-auto'>Rs.{product.price}</h5> </span>
            <div className="buttons">
                <button className='' onClick={()=>Decrease(product.id)}><b>-</b></button>
                <button className=''><b>{quantity}</b></button>
                <button className='' onClick={()=>Increase(product.id)}><b>+</b></button>
            </div>
            <button className='btn btn-sm btn-danger btn_remove' onClick={()=>dispatch({type:"Remove", id:product.id})}><DeleteForeverIcon/></button>
        </div>

            */
        }
       <div className="table-responsive w-100  mt-0">
    <table className="table align-middle mt-0 pt-0">
       

        <tbody className="tbody">
            <tr className="text-center">
                <td className="text-start" style={{ width: "280px"}}>
                    <div className="d-flex  productBox">
                        <div className="imgWrapper_cart mr-3 mb-0">
                            <img
                                src={product.images[0]}
                                className="img-fluid image_cart"
                                style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "5px", marginRight: "50px" }}
                            />
                        </div>

                        <div className="info" style={{ width: "250px"}}>
                            <h6 className="mb-1">{product.name.substr(0, 25) + "..."}</h6>
                            
                            <Rating name="half-rating-read" defaultValue={product.rating} precision={0.5} readOnly />
                        </div>
                    </div>
                </td>

                <td className="item_td" style={{ width: "250px"}}>
                    <div className="d-flex flex-column" >
                        
                        <span className="newPrice text-danger fw-bold">Rs.{product.discountPrice}</span>
                        <del className="oldPrice small text-muted">Rs.{product.price}</del>
                    </div>
                </td>

                <td className="item_td"  style={{ width: "180px"}}>
                    <div className="buttons d-flex justify-content-center align-items-center">
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => Decrease(product.id)}>−</button>
                        <span className="mx-2 fw-bold">{quantity}</span>
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => Increase(product.id)}>+</button>
                    </div>
                </td>

                <td className="fw-bold item_td" style={{ width: "180px"}}>
                    Rs.{product.discountPrice * quantity}
                </td>

                <td className="item_td" style={{ width: "180px"}}>
                    <button
                        className="btn btn-sm btn-danger btn_remove"
                        onClick={() => dispatch({ type: "Remove", id: product.id })}
                    >
                        <DeleteForeverIcon />
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</div>

        
    
    </div>
  )
}

export default CartProducts
