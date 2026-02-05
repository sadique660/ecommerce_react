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
       
        </>
    )

}
export default Dashboard;
