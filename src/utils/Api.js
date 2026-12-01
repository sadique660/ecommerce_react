import axios from 'axios';
//require('dotenv/config');
//require('dotenv').config();

// Vite embeds this at build time; production must never target the visitor's localhost.
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://ecommerce-backend-3mc5.onrender.com').replace(/\/$/, '');

export const fetchDataFromApi = async (url)=>{
    try{
        const {data} = await axios.get(API_BASE_URL + url)
        return data;

    }catch(error){
        console.log(error);
        return error;
    }

}

export const postData = async (url, formData) => {
  try {
    console.log('POST', url);
    const response = await axios.post(`${API_BASE_URL}${url}`, formData);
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
    const {res} = await axios.put(`${API_BASE_URL}${url}`, updatedData)
    return res;
}

export const deleteData = async (url) =>{
    
    const {res} = await axios.delete(`${API_BASE_URL}${url}` )
    return res;
}


