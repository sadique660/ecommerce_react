const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv/config');
//const port = process.env.PORT || 4000
//const authJwt = require('./jwt.js');

app.use(cors());
//app.options('*', cors());
 
// middleware
app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json({ limit: '25mb' }));
//app.use(authJwt());

//Routes
const categoryRoutes = require('./routes/category.js');
const subcategoryRoutes = require('./routes/subcategory.js');
const productRoutes = require('./routes/products.js');
const lastviewd = require('./routes/lastviewedproducts.js');
const user = require('./routes/user.js');
const customer = require('./routes/customer.js');
const cart = require('./routes/cart.js');
const order = require('./routes/order.js');
const search = require('./routes/search.js');
const address = require('./routes/address.js');
const reviews = require('./routes/reviews.js');


app.use('/api/category', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/subcategory', subcategoryRoutes);
app.use('/api/lastviewd', lastviewd);
app.use('/api/user', user);
app.use('/api/customer', customer);
app.use('/api/cart', cart);
app.use('/api/order', order);
app.use('/api/search', search);
app.use('/api/address', address);
app.use('/api/reviews', reviews);



//database
mongoose.connect(process.env.CONNECTION_STRING, {
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(()=>{
    console.log("Database Connection is ready");
    
    //Server
    const port = process.env.PORT || 4000;
    app.listen(port, ()=>{
    console.log(`Server is  running http://localhost:${port}`);

})
})
.catch((err)=>{
    console.log(err);
})




