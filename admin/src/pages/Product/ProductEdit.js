import React, { useContext, useEffect, useRef, useState } from 'react'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link, useParams } from "react-router-dom";
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { FaCloudUploadAlt } from "react-icons/fa";
import { fetchDataFromApi, postData, editData } from '../../utils/Api';
import { MyContext } from '../../App'; 
import { useNavigate } from 'react-router-dom';
import OutlinedInput from '@mui/material/OutlinedInput';
import ProductVariants from '../../components/ProductVariants/ProductVariants';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

function getStyles(name, personName, theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}



const ProductEdit = () => {
  const [categoryVal, setCategoryVal] = useState('');
  const [subCategoryVal, setSubCategoryVal] = useState('');
  const [productRams, setProductRams]= useState([]);
  const [productWeight, setProductWeight]= useState([]);
  const [productSize, setProductSize] = useState([]);
  const [productVariants, setProductVariants] = useState([]);
  
const [ratingValue, setRatingValue] = useState(1)
  const [isFeaturedValue, setIsFeaturedValue] = useState('');
  const [productData, setProductData] = useState([]);
  const [catData, setCatData]= useState([]);
  const [subCatData, setSubCatData] = useState([]);
  const [isLoading, setIsLoading]= useState(false)
  const [productImgArr, setProductImgArr] = useState([]);
  const [formFields, setFormFields] = useState({
    name:'',
    description:'',
    images:[],
    brand:'',
    price:0,
    discountPrice:0,
    categoryName:'',
    subCategoryId:'',
    category:'',
    subCat:'',
    countInStock:0,
    rating:0,
    isFeatured:'',
    discount:0,
    productRAMS:[],
    productSIZE:[],
    productWEIGHT:[]
  })

  const history = useNavigate();
   let {id} = useParams();
  const productImages = useRef();
  const context = useContext(MyContext);

 useEffect(()=>{
             context.setProgress(20);
             fetchDataFromApi(`/api/products/product/${id}`).then((res)=>{
                 setProductData(res)
                 console.log(res);
                 setFormFields({
                   name:res.name,
                   description:res.description,
                   images:res.images,
                   brand:res.brand,
                   price:res.price,
                   discountPrice:res.discountPrice,
                   category:res.category?._id || res.category?.id || res.category,
                   categoryName:res.categoryName,
                   subCategoryId:res.subCategoryId,
                   subCat:res.subCat?._id || res.subCat?.id || res.subCat,
                   countInStock:res.countInStock,
                   rating:res.rating,
                   isFeatured:res.isFeatured,
                   discount:res.discount,
                   productRAMS:res.productRAMS,
                   productSIZE:res.productSIZE,
                   productWEIGHT:res.productWEIGHT
                   
                 })
                 setIsFeaturedValue(res.isFeatured);
                 setRatingValue(res.Rating);
                 setCategoryVal(res.category?._id || res.category?.id || res.category);
                 setSubCategoryVal(res.subCat?._id || res.subCat?.id || res.subCat);
                 setIsFeaturedValue(res.isFeatured);
                 setProductRams(res.productRAMS);
                 setProductSize(res.productSIZE);
                 setProductWeight(res.productWEIGHT);
                 setProductVariants(Array.isArray(res.variants) ? res.variants : []);
                 setProductImgArr(res.images);
                 
                  
                  context.setProgress(100);
             })

             //fetching category data to select category
             context.setProgress(20);
                           fetchDataFromApi('/api/category').then((res)=>{
                             setCatData(res);
                             
                           })

                            fetchDataFromApi('/api/subcategory').then((res)=>{
                              setSubCatData(res);
                              context.setProgress(100);
                            })
         }, []);

  const handleChangeCategory = (event) => {
    setCategoryVal(event.target.value);
    setFormFields(()=>({
      ...formFields,
     category:event.target.value
    }))
  };

  const handleChangeSubCategory = (event) => {
    setSubCategoryVal(event.target.value);
    setFormFields(()=>({
      ...formFields,
     subCat:event.target.value
    }))
  };
  const handleChangeIsFeatured = (event) => {
    setIsFeaturedValue(event.target.value);
    setFormFields(()=>({
      ...formFields,
     isFeatured:event.target.value
    }))
  };

 const handleChangeProductRams = (event) => {
    //setProductRams(event.target.value);
    //setFormFields(()=>({
     // ...formFields,
     //productRAMS:event.target.value
    //}))

    const {
      target: { value },
    } = event;
    setProductRams(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
     
    );
      formFields.productRAMS=value;
      console.log("RAM SIZE ====", value)
  };

  const handleChangeProductSize = (event) => {
    //setProductSize(event.target.value);
    //setFormFields(()=>({
      //...formFields,
     //productSIZE:event.target.value
    //}))
    const {
      target: { value },
    } = event;
    setProductSize(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
    formFields.productSIZE=value;
  };

   const handleChangeProductWeight = (event) => {
    //setProductWeight(event.target.value);
    //setFormFields(()=>({
      //...formFields,
     //productWEIGHT:event.target.value
    //}))
    const {
      target: { value },
    } = event;
    setProductWeight(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
     formFields.productWEIGHT=value;

    
  };
  const selectCat = (cat) => {
    formFields.categoryName=cat;
  }
  
  const selectSubCat = (subcat) => {
    formFields.subCategoryId=subcat;
  }

  const addProductImages = () =>{
    const files = Array.from(productImages.current.files || []);
    if (!files.length) return;
    Promise.all(files.map((file) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
      reader.readAsDataURL(file);
    }))).then((images) => setProductImgArr((prev) => [...prev, ...images]))
      .catch((error) => context.setAlertBox({ open: true, color: 'error', msg: error.message }));
    productImages.current.value = '';
  }
 
  
  const inputChange = (e) =>{
    setFormFields(()=>({
      ...formFields,
      [e.target.name]:e.target.value
    }))

  }

  const changeInput = (e) =>{
                setFormFields(()=>(
                  {
                    ...formFields,
                    [e.target.name]:e.target.value
                  }
                ))
            }

  const addImgUrl = (e) =>{
    const arr=[];
    arr.push(e.target.value);
    setFormFields(()=>(
      {
        ...formFields,
        [e.target.name]:arr
      }

    ))
  }

   const productEditFun = (e) => {
                e.preventDefault(); 
                try{
                    setIsLoading(true);
                    context.setProgress(20);
                      editData(`/api/products/product/${id}`, { ...formFields, images: productImgArr, variants: productVariants }).then((res) =>{
                          fetchDataFromApi('/api/products/product').then((res) => {
                                setProductData(res);
                                setIsLoading(false);
                                context.setProgress(100);
                                 history('/product/list');
                                context.setAlertBox({
                                    open:true,
                                    color:"success",
                                    msg:"Product Updated Successfully !"
                                  })
                                
                          }) 
                      })
  
                }catch(error){
                  console.log(error)
                 }
                  
                  
              }

  //code for inserting into mongo database
  
  const addProduct =(e) =>{
    e.preventDefault();
    if(formFields.name!=="" && formFields.description!=="" && formFields.images!==""  &&
      formFields.brand!=="" && formFields.price!=="" && formFields.discountPrice!=="" &&
      formFields.category!=="" && formFields.countInStock!=="" && formFields.rating!=="" && formFields.isFeatured!=="" )
      {
        setIsLoading(true);
        formFields.images= productImgArr
        //console.log(formFields)
        postData('/api/products/create', formFields).then((res)=>{
          setIsLoading(false);
          history('/product/list');
          context.setAlertBox({
            open:true,
            color:"success",
            msg:"Product Added Successfully !"
        });
            setFormFields({
                name:'',
                description:'',
                images:[],
                brand:'',
                price:'',
                discountPrice:'',
                category:'',
                countInStock:'',
                rating:'',
                isFeatured:''
                })
      })
      }else{
        context.setAlertBox({
        open:true,
        color:"error",
        msg:"Plaese fill all the details !"
      })
      }
    }

  return (
    <div className='right-content1 body'>
            <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                    <h3 className='hd d-flex align-items-center'>Edit Product</h3>
                    <span role="presentation"  className='ml-auto breadcrumb'>
            <Breadcrumbs aria-label="breadcrumb">
            <Link underline="hover" color="inherit" href="/">
              Dashboard
            </Link>
            <Link
              underline="hover"
              color="inherit"
              href="/material-ui/getting-started/installation/"
            >
              Products
            </Link>
            <Typography sx={{ color: 'text.primary' }}>Product Upload</Typography>
          </Breadcrumbs>
        </span>
                    
         </div>

        <form className='form' onSubmit={productEditFun}>
         <div className='row'>
          <div className='col-sm-12'>
            <div className='card p-4'>
              <h5 className='mb-4'>Basic Information</h5>
              <div className='form-group'>
                <h6>PRODUCT NAME</h6>
                <input type='text' name='name' value={formFields.name} onChange={inputChange} />
              </div>

              <div className='form-group'>
                <h6>DESCRIPTION</h6>
               <textarea rows={10} cols={10} name='description' value={formFields.description} onChange={inputChange}></textarea>
              </div>

              <div className='row'>
                <div className='col'>
                  <div className='form-group'>
                    <h6>CATEGORY</h6>
                  <FormControl size="small" className='w-100'>
                  <Select
          value={categoryVal}
          onChange={handleChangeCategory}
          displayEmpty
          inputProps={{ 'aria-label': 'Without label' }}
          className='w-100'
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {
            catData?.categoryList?.length!==0 && catData?.categoryList?.map((cat, index)=>{
              
              return(
                <MenuItem value={cat.id} key={index} onClick={()=>selectCat(cat.name)}>{cat.name}</MenuItem>
              )
            })
          }
          
          
        </Select>
        </FormControl>
        </div>
                </div>

                <div className='col'>
                                  <div className='form-group'>
                                    <h6>SUBCATEGORY</h6>
                                  <FormControl size="small" className='w-100'>
                                                   <Select
                                           value={subCategoryVal}
                                           onChange={handleChangeSubCategory}
                                           displayEmpty
                                           inputProps={{ 'aria-label': 'Without label' }}
                                           className='w-100'
                                         >
                                          <MenuItem value="">
                                            <em>None</em>
                                          </MenuItem>
                                          
                                           {
                                             subCatData?.subcategoryList?.length!==0 && subCatData?.subcategoryList?.map((item, index)=>{
                                               
                                               return(
                                                 <MenuItem value={item.id} key={index} onClick={()=>selectSubCat(item.id)}>{item.subCatName}</MenuItem>
                                               )
                                             })
                                           }
                                           
                                           
                                         </Select>
                                         </FormControl>
                        </div>
                     </div>

                <div className='col'>
                  <div className='form-group'>
                    <h6>BRAND</h6>
                    <input type='text' name='brand' value={formFields.brand} onChange={inputChange}/>
                  
        </div>
                </div>
          </div>
              <div className='row'>
                <div className='col'>
                  <div className='form-group'>
                    <h6>REGULAR PRICE</h6>
                     <input type='text' name='price' value={formFields.price} onChange={inputChange} />
                  </div>
                </div>

                <div className='col'>
                  <div className='form-group'>
                    <h6>DISCOUNT PRICE</h6>
                    <input type='text' name='discountPrice' value={formFields.discountPrice} onChange={inputChange} />
                  </div>
                </div>

                <div className='col'>
                  <div className='form-group'>
                    <h6>IS FEATURED</h6>
                    <FormControl size="small" className='w-100'>
                  <Select
          value={isFeaturedValue}
          onChange={handleChangeIsFeatured}
          displayEmpty
          inputProps={{ 'aria-label': 'Without label' }}
          className='w-100'
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={true}>TRUE</MenuItem>
          <MenuItem value={false}>FALSE</MenuItem>
          
        </Select>
        </FormControl>
                  </div>
                  
                </div>

              </div>

               <div className='row'>

                <div className='col'>
                  <div className='form-group'>
                    <h6>PRODUCT STOCK</h6>
                    <input type='text' name='countInStock' value={formFields.countInStock} onChange={inputChange} />
                  </div>
                </div>

               <div className='col'>
                  <div className='form-group'>
                    <h6>RATINGS</h6>
                     <Rating
                        name="simple-controlled"
                        value={formFields.rating}
                        onChange={(event, newValue) => {
                          setRatingValue(newValue);
                            setFormFields(()=>({
                                ...formFields,
                               rating: newValue
                            }))
                        }}
                      />
                  </div>
                </div>

                <div className='col'>
                  <div className='form-group'>
                    <h6>DISCOUNT</h6>
                    <input type='text' name='discount' value={formFields.discount} onChange={inputChange} />
                  </div>
                </div>
              </div>

              <div className='row legacy-variant-fields'>
                              <div className='col'>
                               
                                <div className='form-group'>
                                  <h6>PRODUCT RAM</h6>
                                      <FormControl size="small" className='w-100'>
                                          <Select
                                      multiple
                                      value={productRams}
                                      onChange={handleChangeProductRams}
                                      displayEmpty
                                      className='w-100'
                                      input={<OutlinedInput label="RAM" />}
                                      MenuProps={MenuProps}
                                    >
                                      <MenuItem value="">
                                        <em>None</em>
                                      </MenuItem>
                                      <MenuItem value={'4GB'}>4GB</MenuItem>
                                      <MenuItem value={'6GB'}>6GB</MenuItem>
                                      <MenuItem value={'8GB'}>8GB</MenuItem>
                                      
                                    </Select>
                                    </FormControl>
                                </div>
                                
                              
              
                              </div>
              
                              <div className='col'>
                               
                                <div className='form-group'>
                                  <h6>PRODUCT SIZE</h6>
                                      <FormControl size="small" className='w-100'>
                                          <Select
                                      multiple
                                      value={productSize}
                                      onChange={handleChangeProductSize}
                                      displayEmpty
                                      className='w-100'
                                      input={<OutlinedInput label="RAM" />}
                                      MenuProps={MenuProps}
                                    >
                                      <MenuItem value="">
                                        <em>None</em>
                                      </MenuItem>
                                      <MenuItem value={'S'}>S</MenuItem>
                                      <MenuItem value={'M'}>M</MenuItem>
                                      <MenuItem value={'L'}>L</MenuItem>
                                      <MenuItem value={'XL'}>XL</MenuItem>
                                      <MenuItem value={'XXL'}>XXL</MenuItem>
                                      <MenuItem value={'XXXL'}>XXXL</MenuItem>
                                      
                                    </Select>
                                    </FormControl>
                                </div>
                                
                              
              
                              </div>
              
                              <div className='col'>
                               
                                <div className='form-group'>
                                  <h6>PRODUCT WEIGHT</h6>
                                      <FormControl size="small" className='w-100'>
                                          <Select
                                          multiple
                                      value={productWeight}
                                      onChange={handleChangeProductWeight}
                                      displayEmpty
                                      className='w-100'
                                      input={<OutlinedInput label="RAM" />}
                                      MenuProps={MenuProps}
                                    >
                                      <MenuItem value="">
                                        <em>None</em>
                                      </MenuItem>
                                      <MenuItem value={'250GM'}>250GM</MenuItem>
                                      <MenuItem value={'500GM'}>500GM</MenuItem>
                                      <MenuItem value={'1KG'}>1KG</MenuItem>
                                      <MenuItem value={'2KG'}>2KG</MenuItem>
                                      <MenuItem value={'3KG'}>3KG</MenuItem>
                                      <MenuItem value={'5KG'}>5KG</MenuItem>
                                      <MenuItem value={'10KG'}>10KG</MenuItem>
                                      <MenuItem value={'20KG'}>20KG</MenuItem>
                                      
                                    </Select>
                                    </FormControl>
                                </div>
                                
                              
              
                              </div>
                             </div>



                  <ProductVariants variants={productVariants} onChange={setProductVariants} />

                  <div className='row'>
                <div className='col'>
                  <div className='form-group'>
                    <h6>PRODUCT IMAGE</h6>
                     <div className='position-relative inputBtn'>
                      <input type='file' ref={productImages} style={{paddingRight:'100px'}} name='images' accept='image/*' multiple />
                      <Button className='btn-blue' onClick={addProductImages}>Add</Button>
                     </div>
                  </div>
                </div>
                </div>

              

            <Button type='submit' className='btn-blue btn-big' >
              < FaCloudUploadAlt/>&nbsp; {isLoading===true ? <CircularProgress color="inherit" className='loader' />: 'PUBLISH & VIEW'}</Button>
            </div>

          </div>
          <div className='col-sm-3'>
            <div className='stickybox'>
              {
                productImgArr?.length !== 0 &&  <h4>Product Images</h4>
              }
             
              <div className='imgGrid d-flex ' id='imgGrid'>
              {
                productImgArr?.map((image, index)=>{
                  return(
                    <div className='img' key={index}>
                      <img src={image} alt='image' className='w-100' />
                     </div>
                  )
                })
              }

                
                 </div>
             </div>
          </div>

         </div>
         </form>
      
    </div>
  )
}

export default ProductEdit
