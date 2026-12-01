
import axios from "axios";
import { createContext, useContext, useEffect, useReducer } from "react";
import reducer from "../reducer/ProductReducer";
//import API from './Data.json'
const AppContext = createContext();


const API = `${(import.meta.env.VITE_API_BASE_URL || "https://ecommerce-backend-3mc5.onrender.com").replace(/\/$/, "")}/api/products`;
//const API = "https://fakestoreapi.com/products";
//const API = "https://api.escuelajs.co/api/v1/products"
const initialState = {
    isLoading:false,
    isError:false,
    products:[],
    feature_products:[],
    isSingleLoading:false,
    singleProduct:{},

}

const AppProvider = ({children})=>{

    const [state, dispatch] = useReducer(reducer, initialState);
    const getProducts = async(url) =>{
        dispatch({type:"SET_LOADING"});
        try {
            const res = await axios.get(url);
            //console.log(res);
            const products = await res.data;
            //console.log(products);
            dispatch({type:"MY_API_DATA", payload:products});
           // console.log(action.payload);
    
        } catch (error) {
            dispatch({type:"API_ERROR"});
            
        }
    };

    // Api call for Single Product

    const getSingleProduct = async (url)=>{
        dispatch({type:"SET_SINGLE_LOADING"});
        try {
            const res = await axios.get(url);
            //console.log(res);
            const singleProduct = await res.data;
            dispatch({type:"SET_SINGLE_PRODUCT", payload:singleProduct });
            
        } catch (error) {
            dispatch({type:"SET_SINGLE_ERROR"});
            
        }

    }

    useEffect (() =>{
        getProducts(API);
    },[]);


    return(
        <AppContext.Provider value={{ ...state, getSingleProduct}}>
            {children}
        </AppContext.Provider>
    )

};

// Creating Own Global Custom Hook

const useProductContext = () =>{
    return useContext(AppContext);
        
};



export {AppProvider, AppContext, useProductContext};
