import axios from 'axios';
//require('dotenv/config');
//require('dotenv').config();

export const fetchDataFromApi = async (url)=>{
    try{
        const {data} = await axios.get("https://ecommerce-backend-3mc5.onrender.com" + url)
        return data;

    }catch(error){
        console.log(error);
        return error;
    }

}
/*
export const postData = async (url, formData) =>{
    try{
        console.log(url);
        const {res} = await axios.post(`https://ecommerce-backend-3mc5.onrender.com${url}`, formData)
        return res;
    }catch(error){
        console.log("Sadique ..Post data error in Api Page", error);
        return error;

    }
    
}
    */
   export const postData = async (url, formData) => {
  try {
    console.log('POST', url);
    const response = await axios.post(`https://ecommerce-backend-3mc5.onrender.com${url}`, formData);
    // return response.data if that's what the caller expects
    return response.data;
  } catch (error) {
    console.error("postData error:", error);
    // rethrow so caller's .catch() runs
    throw error;
  }
};


export const editData = async (url, updatedData) =>{
    console.log(url);
    const {res} = await axios.put(`https://ecommerce-backend-3mc5.onrender.com${url}`, updatedData)
    return res;
}

export const deleteData = async (url) =>{
    
    const {res} = await axios.delete(`http://localhost:4000${url}` )
    return res;
}
