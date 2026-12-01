import React, { useContext, useEffect, useMemo, useState } from 'react';
import Slider from '@mui/material/Slider';
import Button from '@mui/material/Button';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import { MyContext } from '../../App';
import { fetchDataFromApi } from '../../utils/Api';
import { getDisplayPrice } from '../../utils/productVariants';
import './Sidebar.css';

const formatPrice = (price) => Number(price || 0).toLocaleString('en-IN');

const Sidebar = ({
  products = [],
  selectedCategory = '',
  onCategorySelect,
  onPriceFilter,
}) => {
  const context = useContext(MyContext);
  const [priceRange, setPriceRange] = useState([0, 0]);
  const searchProducts = context.searchData?.productList || context.searchData;
  const inventoryProducts = context.productData?.productList || context.productData;
  const priceProducts = products.length
    ? products
    : Array.isArray(searchProducts) && searchProducts.length
      ? searchProducts
      : Array.isArray(inventoryProducts)
        ? inventoryProducts
        : [];

  const bounds = useMemo(() => {
    const prices = priceProducts
      .map((product) => Number(getDisplayPrice(product).price))
      .filter((price) => Number.isFinite(price) && price > 0);

    if (!prices.length) return { min: 0, max: 10000 };

    const min = Math.floor(Math.min(...prices));
    const max = Math.ceil(Math.max(...prices));
    return { min, max: max > min ? max : min + 1 };
  }, [priceProducts]);

  useEffect(() => {
    setPriceRange([bounds.min, bounds.max]);
  }, [bounds.min, bounds.max]);

  const selectCategory = async (categoryName) => {
    if (onCategorySelect) {
      onCategorySelect(categoryName);
      return;
    }

    const endpoint = categoryName
      ? `/api/products?categoryName=${encodeURIComponent(categoryName)}`
      : '/api/products/';
    const result = await fetchDataFromApi(endpoint);
    context.setSearchData?.(result?.productList ? result : { productList: [] });
  };

  const handlePriceChange = (_event, nextRange) => setPriceRange(nextRange);
  const handleInputChange = (index) => (event) => {
    const nextValue = Number(event.target.value);
    if (!Number.isFinite(nextValue)) return;

    setPriceRange((current) => {
      const next = [...current];
      next[index] = Math.min(bounds.max, Math.max(bounds.min, nextValue));
      if (next[0] > next[1]) next[index === 0 ? 1 : 0] = nextValue;
      return next;
    });
  };

  const resetPrice = () => {
    const fullRange = [bounds.min, bounds.max];
    setPriceRange(fullRange);
    onPriceFilter?.(null);
  };

  return (
    <aside className="sidebar">
      <section className="card sidebar-filter-card">
        <h5 className="sidebar-section-title">Categories</h5>
        <div className="catList" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`catItem sidebar-category-button ${selectedCategory === '' ? 'active' : ''}`}
            aria-pressed={selectedCategory === ''}
            onClick={() => selectCategory('')}
          >
            <span className="sidebar-category-label">All categories</span>
            <span className="sidebar-category-arrow" aria-hidden="true">›</span>
          </button>

          {context.catData?.categoryList?.map((category) => (
            <button
              type="button"
              className={`catItem sidebar-category-button ${selectedCategory === category.name ? 'active' : ''}`}
              key={category._id || category.id || category.name}
              aria-pressed={selectedCategory === category.name}
              onClick={() => selectCategory(category.name)}
            >
              <span className="sidebar-category-icon">
                {category.images?.[0] && <img src={category.images[0]} alt="" />}
              </span>
              <span className="sidebar-category-label">{category.name}</span>
              <span className="sidebar-category-arrow" aria-hidden="true">›</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card sidebar-filter-card price-filter-card">
        <h5 className="sidebar-section-title">Filter by price</h5>
        <p className="price-filter-caption">Choose a price range for these products.</p>

        <div className="price-inputs">
          <label>
            <span>Minimum</span>
            <span className="price-input-wrap">
              <span>₹</span>
              <input
                type="number"
                min={bounds.min}
                max={priceRange[1]}
                value={priceRange[0]}
                onChange={handleInputChange(0)}
                aria-label="Minimum price"
              />
            </span>
          </label>
          <label>
            <span>Maximum</span>
            <span className="price-input-wrap">
              <span>₹</span>
              <input
                type="number"
                min={priceRange[0]}
                max={bounds.max}
                value={priceRange[1]}
                onChange={handleInputChange(1)}
                aria-label="Maximum price"
              />
            </span>
          </label>
        </div>

        <Slider
          className="sidebar-price-slider"
          min={bounds.min}
          max={bounds.max || 1}
          step={1}
          value={priceRange}
          onChange={handlePriceChange}
          valueLabelDisplay="auto"
          valueLabelFormat={(price) => `₹${formatPrice(price)}`}
          getAriaLabel={() => 'Price range'}
          disabled={!priceProducts.length}
        />

        <div className="price-range-summary">
          <span>₹{formatPrice(bounds.min)}</span>
          <span>₹{formatPrice(bounds.max)}</span>
        </div>

        <div className="price-filter-actions">
          <Button
            className="sidebar-apply-button"
            variant="contained"
            startIcon={<FilterAltOutlinedIcon />}
            onClick={() => onPriceFilter?.(priceRange)}
            disabled={!priceProducts.length}
          >
            Apply filter
          </Button>
          <Button className="sidebar-reset-button" onClick={resetPrice}>
            Reset
          </Button>
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;
