import DashboardBox from "./Dashboardbox/DashboardBox";
import PersonIcon from '@mui/icons-material/Person';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState, useContext, useEffect } from "react";
import Button from '@mui/material/Button';
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoTimerOutline } from "react-icons/io5";
import { Chart } from "react-google-charts";
import InputLabel from '@mui/material/InputLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { IoEyeOutline } from "react-icons/io5";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import skirt from '../../assets/images/skirt.jpg'
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { Link } from "react-router-dom";
import { deleteData, editData, fetchDataFromApi } from '../../utils/Api';
import {MyContext} from '../../App';
import Rating from '@mui/material/Rating';




const ITEM_HEIGHT = 48;
const Dashboard = ()=>{

    const data = [
  ["Year", "Sales", "Expenses"],
  ["2013", 1000, 400],
  ["2014", 1170, 460],
  ["2015", 660, 1120],
  ["2016", 1030, 540],
];

const options = {
  title: "Company Performance",
  hAxis: { title: "Year", titleTextStyle: { color: "#333" } },
  vAxis: { minValue: 0 },
  chartArea: { width: "80%", height: "40%" },
  backgroundColor: 'transparent',
};

    const [anchorEl, setAnchorEl] = useState(null);
    const [showBy, setShowBy] = useState('');
    const [categoryBy, setCategoryBy] = useState('');
    const [brandBy, setBrandBy] = useState('');
    const [searchBy, setSearchBy] = useState('');
     const [productData, setProductData] = useState([]);
    const [formFields, setFormFields] = useState({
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
            const context = useContext(MyContext);
    
    
           useEffect(()=>{
                context.setProgress(20);
                fetchDataFromApi('/api/products').then((res)=>{
                    setProductData(res)
                     console.log(res);
                     context.setProgress(100);
                })
            }, []);

      const open = Boolean(anchorEl);
      const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
      };
      const handleClose = () => {
        setAnchorEl(null);
      };

       const handleChange = (event, value) =>{
                    context.setProgress(20);
                    fetchDataFromApi(`/api/products?page=${value}`).then((res) => {
                      setProductData(res)
                      context.setProgress(100);
                      console.log(res);
                    })
      
              }     
                     
      
                     const deleteProduct = (id) => {
                             context.setProgress(20);
                             deleteData(`/api/products/${id}`).then(res => {
                               fetchDataFromApi('/api/products').then((res) => {
                                             setProductData(res)
                                             context.setProgress(100);
                                             context.setAlertBox({
                                                       open:true,
                                                       color:"success",
                                                       msg:"Product Deleted Successfully !"
                                                     })
                                         })
                     
                             })
                            }     
             
    return(
        <>
       <div className="right-content body">
         <div className="row dashboardWrapperRow">
            <div className="col-md-8">
                <div className="dashboardBoxWrapper d-flex">
                    <DashboardBox color={["#1da256", "#48d483"]} icon={<PersonIcon/>} grow={true}/> 
                    <DashboardBox color={["#c012e2", "#eb64fe"]} icon={<ShoppingCartIcon/>}/> 
                    <DashboardBox color={["#2c78e5", "#60aff5"]} icon={<ShoppingBagIcon/>}/> 
                    <DashboardBox color={["#e1950e", "#f3cd29"]} icon={<AutoGraphIcon/>}/> 
                   
                </div>
             </div>
             <div className="col-md-4 pl-0">
                <div className="box graphBox">
                     <div className='d-flex align-items-center w-100 bottomElem'>
                              <h6 className='text-white mb-0 mt-0'>Total Sales</h6>
                              <div className='ml-auto toggleWrapper'>
                                <Button className='toggle_icon' onClick={handleClick}><BsThreeDotsVertical/></Button>
                    
                                <Menu
                            id="dropdown_menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            slotProps={{
                              paper: {
                                style: {
                                  maxHeight: ITEM_HEIGHT * 4.5,
                                  width: '20ch',
                                },
                              },
                              list: {
                                'aria-labelledby': 'long-button',
                              },
                            }}
                          >
                            
                              <MenuItem onClick={handleClose}>
                                <IoTimerOutline/>Last Day
                              </MenuItem>
                               <MenuItem   onClick={handleClose}>
                                <IoTimerOutline/>Last Week
                              </MenuItem>
                               <MenuItem  onClick={handleClose}>
                                <IoTimerOutline/>Last Month
                              </MenuItem>
                              <MenuItem  onClick={handleClose}>
                                <IoTimerOutline/>Last Year
                              </MenuItem>
                            
                          </Menu>
                              </div>
                              
                            </div>

                    <h3 className='text-white font-weigt-bold'>$78,435.876</h3>
                    <p>$46.875 Last Month</p>
                    <div className="chart1">
                        <Chart chartType="AreaChart" data={data} options={options} />;
                    </div>

                </div>

             </div>
        </div>

        <div className='card shadow border-0 p-3 mt-4'>
            <h3 className='hd'>Best Selling Products</h3>
            <div className='row cardFilters mt-3'>
                <div className='col-md-3'>
                    <h6>SHOW BY </h6>
                    <FormControl  size="small" className="w-100">
                    <Select
                      value={showBy}
                      onChange={(e)=>setShowBy(e.target.value)}
                      className="w-100"
                      displayEmpty
                      inputProps={{ 'aria-label': 'Without label' }}
                    >
                      <MenuItem value="">
            <em>None</em>
                  </MenuItem>
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                    </FormControl>
                </div>
                 <div className='col-md-3'>
                    <h6>CATEGORY BY </h6>
                    <FormControl  size="small" className="w-100">
                    <Select
                      value={categoryBy}
                      onChange={(e)=>setCategoryBy(e.target.value)}
                      className="w-100"
                      displayEmpty
                      inputProps={{ 'aria-label': 'Without label' }}
                    >
                      <MenuItem value="">
            <em>None</em>
                  </MenuItem>
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                    </FormControl>
                </div>
                 <div className='col-md-3'>
                    <h6>BRAND BY </h6>
                    <FormControl  size="small" className="w-100">
                    <Select
                      value={brandBy}
                      onChange={(e)=>setBrandBy(e.target.value)}
                      className="w-100"
                      displayEmpty
                      inputProps={{ 'aria-label': 'Without label' }}
                    >
                      <MenuItem value="">
            <em>None</em>
                  </MenuItem>
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                    </FormControl>
                </div>
                 <div className='col-md-3'>
                    <h6>SEARCH BY</h6>
                    <FormControl  size="small" className="w-100">
                    <Select
                      value={searchBy}
                      onChange={(e)=>setSearchBy(e.target.value)}
                      className="w-100"
                      displayEmpty
                      inputProps={{ 'aria-label': 'Without label' }}
                    >
                      <MenuItem value="">
            <em>None</em>
                  </MenuItem>
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                    </FormControl>
                </div>
            </div>

            <div className="table-responsive w-100 p-3 mt-0">
               <table className="table table-bordered w-100 v-align">
                                              <thead className="thead-dark">
                                                <tr>
                                                 <th>UID</th>
                                                      <th>PRODUCT</th>
                                                      <th>CATEGORY</th>
                                                      <th>BRAND</th>
                                                      <th>PRICE</th>
                                                      <th>STOCK</th>
                                                      <th>RATING</th>
                                                      <th>ORDER</th>
                                                      <th>SALES</th>
                                                      <th>ACTION</th>
                                                  
                                                </tr>
                                              </thead>
                                              <tbody className='tbody'>
                                                  {
                                                      productData?.productList?.length!==0 && productData?.productList?.map((item, index)=>{
                                                          return(
              
              
                                                  <tr>
                                                      <td>{index+1}</td>
                                                          <td>
                                                              <div className="d-flex align-items-center productBox ">
                                                              <div className="imgWrapper">
                                                                  <div className="img1"><img src={item.images[0]} className="w-100"/></div>
                                                              </div>
                                                              <div className="info">
                                                                  <h6>{item.name}</h6>
                                                                  <p>{item.description}</p>
                                                              </div>
                                                              </div>
                                                          </td>
                                                          <td>{item.category.name}</td>
                                                          <td>{item.brand}</td>
                                                          <td>
                                                              <del className="oldPrice">Rs.{item.price}</del>
                                                              <span className="newPrice text-danger">Rs.{item.discountPrice}</span>
                                                          </td>
                                                          <td>{item.countInStock}</td>
                                                          <td>
                                                              <Rating name="read-only" precision={0.5} value={item.rating} readOnly />
                                                          </td>
                                                          <td>220</td>
                                                          <td>Rs. 45k</td>
                                                          <td>
                                                              <div className="actions d-flex align-items-center">
                                                              
                                                              <Link to='/product/details'> <Button className="secondary" color="secondary"><IoEyeOutline/></Button></Link>
                                                              <Button className="success" color="success"><CiEdit/></Button>
                                                              <Button className="error" color="error" onClick={()=>deleteProduct(item.id)}><MdDeleteOutline/></Button>
                                      
                                                              </div>
                                                          </td>                              
                                                  </tr>
                              
                                                          )
                                                      })
                                                  }
                                                
                                                
                              
                                                 
                              
                                                 
                                              </tbody>
                                            </table>
              <div className="d-flex tableFooter">
                <p>Showing <b>{productData?.page}</b> of <b>{productData?.productList?.length}</b> results</p>
                                                
                                                <Pagination count={productData?.totalPages} color="primary" className="pagination" onChange={handleChange}/>
              </div>
            </div>

        </div>
        </div> 
       
        </>
    )

}
export default Dashboard;
