import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import PersonIcon from '@mui/icons-material/Person';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import { Chart } from "react-google-charts";
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Rating from '@mui/material/Rating';
import { Link } from "react-router-dom";
import { fetchDataFromApi } from '../../utils/Api';
import { MyContext } from '../../App';
import DashboardBox from "./Dashboardbox/DashboardBox";

const currency = (value) => `₹${(Number(value) || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const productIdOf = (item) => String(item?.productId?._id || item?.productId || item?.id || '');
const lineRevenue = (item) => Number(item?.total) || (Number(item?.price) || 0) * (Number(item?.quantity) || 1);

const Dashboard = () => {
  const context = useContext(MyContext);
  const vendorId = context.user?.userId;
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageSize, setPageSize] = useState(10);
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [search, setSearch] = useState('');

  const loadDashboard = useCallback(async () => {
    if (!vendorId) return;
    setLoading(true);
    context.setProgress(25);
    try {
      const [firstPage, vendorOrders] = await Promise.all([
        fetchDataFromApi(`/api/products/${vendorId}?page=1`),
        fetchDataFromApi(`/api/order/vendor/${vendorId}/products`),
      ]);
      if (firstPage?.message && !firstPage?.productList) throw new Error(firstPage.message);
      let allProducts = firstPage?.productList || [];
      const totalPages = Number(firstPage?.totalPages) || 1;
      if (totalPages > 1) {
        const pages = await Promise.all(Array.from({ length: totalPages - 1 }, (_, index) =>
          fetchDataFromApi(`/api/products/${vendorId}?page=${index + 2}`)));
        allProducts = allProducts.concat(...pages.map((result) => result?.productList || []));
      }
      setProducts(allProducts);
      setOrders(Array.isArray(vendorOrders) ? vendorOrders : []);
    } catch (error) {
      console.error('Could not load vendor dashboard:', error);
      context.setAlertBox({ open: true, color: 'error', msg: 'Could not load dashboard data.' });
      setProducts([]);
      setOrders([]);
    } finally {
      setLoading(false);
      context.setProgress(100);
    }
  }, [vendorId, context.setProgress, context.setAlertBox]);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  const productStats = useMemo(() => {
    const stats = new Map();
    products.forEach((product) => stats.set(String(product._id || product.id), { orders: 0, units: 0, sales: 0 }));
    orders.forEach((order) => (order.products || []).forEach((line) => {
      const key = productIdOf(line);
      if (!stats.has(key)) return;
      const stat = stats.get(key);
      stat.orders += 1;
      stat.units += Number(line.quantity) || 1;
      stat.sales += lineRevenue(line);
    }));
    return stats;
  }, [products, orders]);

  const metrics = useMemo(() => {
    const now = new Date();
    const monthOrders = orders.filter((order) => {
      const date = new Date(order.date);
      return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
    });
    const revenue = orders.reduce((sum, order) => sum + (order.products || []).reduce((subtotal, line) => subtotal + lineRevenue(line), 0), 0);
    const monthRevenue = monthOrders.reduce((sum, order) => sum + (order.products || []).reduce((subtotal, line) => subtotal + lineRevenue(line), 0), 0);
    const units = orders.reduce((sum, order) => sum + (order.products || []).reduce((subtotal, line) => subtotal + (Number(line.quantity) || 1), 0), 0);
    const monthUnits = monthOrders.reduce((sum, order) => sum + (order.products || []).reduce((subtotal, line) => subtotal + (Number(line.quantity) || 1), 0), 0);
    return { revenue, monthRevenue, units, monthUnits, monthOrders: monthOrders.length };
  }, [orders]);

  const chartData = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const monthly = Array(12).fill(0);
    orders.forEach((order) => {
      const date = new Date(order.date);
      if (date.getFullYear() === currentYear) {
        monthly[date.getMonth()] += (order.products || []).reduce((sum, line) => sum + lineRevenue(line), 0);
      }
    });
    return [['Month', 'Sales'], ...monthly.map((sales, index) => [new Date(currentYear, index).toLocaleString('en', { month: 'short' }), sales])];
  }, [orders]);

  const categories = [...new Set(products.map((product) => product.category?.name).filter(Boolean))];
  const brands = [...new Set(products.map((product) => product.brand).filter(Boolean))];
  const filteredProducts = products.filter((product) => {
    const term = search.trim().toLowerCase();
    return (!category || product.category?.name === category) && (!brand || product.brand === brand) &&
      (!term || `${product.name || ''} ${product.brand || ''} ${product.category?.name || ''}`.toLowerCase().includes(term));
  });
  const tableProducts = pageSize === -1 ? filteredProducts : filteredProducts.slice(0, Number(pageSize) || 10);

  return <div className="right-content body">
    <div className="row dashboardWrapperRow">
      <div className="col-md-8"><div className="dashboardBoxWrapper d-flex">
        <DashboardBox title="Total Products" value={products.length} caption="Your active catalog" icon={<ShoppingBagIcon />} color={["#1da256", "#48d483"]} />
        <DashboardBox title="Total Orders" value={orders.length} caption={`${metrics.monthOrders} this month`} icon={<ShoppingCartIcon />} color={["#c012e2", "#eb64fe"]} />
        <DashboardBox title="Units Sold" value={metrics.units} caption={`${metrics.monthUnits} this month`} icon={<PersonIcon />} color={["#2c78e5", "#60aff5"]} />
        <DashboardBox title="Total Sales" value={currency(metrics.revenue)} caption={`${currency(metrics.monthRevenue)} this month`} icon={<AutoGraphIcon />} color={["#e1950e", "#f3cd29"]} />
      </div></div>
      <div className="col-md-4 pl-0"><div className="box graphBox">
        <h6 className="text-white mb-2">Vendor Sales</h6>
        <h3 className="text-white font-weight-bold">{currency(metrics.revenue)}</h3>
        <p>{currency(metrics.monthRevenue)} this month</p>
        <div className="chart1"><Chart chartType="AreaChart" data={chartData} options={{ title: `Monthly sales · ${new Date().getFullYear()}`, legend: { position: 'none' }, hAxis: { title: 'Month' }, vAxis: { minValue: 0, format: '₹#,###' }, chartArea: { width: '82%', height: '65%' }, backgroundColor: 'transparent', colors: ['#ffd166'] }} /></div>
      </div></div>
    </div>

    <div className="card shadow border-0 p-3 mt-4">
      <div className="d-flex align-items-center justify-content-between"><h3 className="hd">Your Best Selling Products</h3><span>{loading ? 'Loading…' : `${filteredProducts.length} products`}</span></div>
      <div className="row cardFilters mt-3">
        <div className="col-md-3"><h6>SHOW</h6><FormControl size="small" className="w-100"><Select value={pageSize} onChange={(event) => setPageSize(event.target.value)}><MenuItem value={10}>10 products</MenuItem><MenuItem value={20}>20 products</MenuItem><MenuItem value={50}>50 products</MenuItem><MenuItem value={-1}>All products</MenuItem></Select></FormControl></div>
        <div className="col-md-3"><h6>CATEGORY</h6><FormControl size="small" className="w-100"><Select displayEmpty value={category} onChange={(event) => setCategory(event.target.value)}><MenuItem value="">All categories</MenuItem>{categories.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</Select></FormControl></div>
        <div className="col-md-3"><h6>BRAND</h6><FormControl size="small" className="w-100"><Select displayEmpty value={brand} onChange={(event) => setBrand(event.target.value)}><MenuItem value="">All brands</MenuItem>{brands.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</Select></FormControl></div>
        <div className="col-md-3"><h6>SEARCH</h6><TextField size="small" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Product, brand or category" /></div>
      </div>
      <div className="table-responsive w-100 p-3 mt-0"><table className="table table-bordered w-100 v-align">
        <thead className="thead-dark"><tr><th>UID</th><th>PRODUCT</th><th>CATEGORY</th><th>BRAND</th><th>PRICE</th><th>STOCK</th><th>RATING</th><th>ORDERS</th><th>SALES</th></tr></thead>
        <tbody className="tbody">{tableProducts.map((product, index) => {
          const stats = productStats.get(String(product._id || product.id)) || { orders: 0, units: 0, sales: 0 };
          return <tr key={product._id || product.id || index}>
            <td>{index + 1}</td><td><div className="d-flex align-items-center productBox"><div className="imgWrapper"><div className="img1"><img src={product.images?.[0] || ''} alt={product.name || 'Product'} className="w-100" /></div></div><div className="info"><h6>{product.name}</h6><p>{product.description}</p></div></div></td>
            <td>{product.category?.name || '—'}</td><td>{product.brand || '—'}</td><td><del className="oldPrice">{currency(product.price)}</del><span className="newPrice text-danger">{currency(product.discountPrice || product.price)}</span></td><td>{Number(product.countInStock) || 0}</td><td><Rating precision={0.5} value={Number(product.rating) || 0} readOnly /></td><td>{stats.orders} ({stats.units} units)</td><td>{currency(stats.sales)}</td>
          </tr>;
        })}{!loading && tableProducts.length === 0 && <tr><td colSpan="9" className="text-center">No products found for this vendor.</td></tr>}</tbody>
      </table><div className="d-flex tableFooter"><p>Showing <b>{tableProducts.length}</b> of <b>{filteredProducts.length}</b> vendor products</p><Link className="ml-auto" to="/product/list">Manage products</Link></div></div>
    </div>
  </div>;
};

export default Dashboard;
