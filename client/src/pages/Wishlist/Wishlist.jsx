import React from 'react';
import { Link } from 'react-router-dom';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useWishlist } from '../../context/WishlistContext';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlistItems, wishlistCount, removeFromWishlist } = useWishlist();

  return (
    <main className="wishlist-page container">
      <section className="wishlist-panel">
        <header className="wishlist-heading">My Wishlist ({wishlistCount})</header>
        {wishlistItems.length === 0 ? (
          <div className="wishlist-empty">Your wishlist is empty. Browse products and tap the heart to save one.</div>
        ) : wishlistItems.map((product) => {
          const id = product.id ?? product._id;
          const regularPrice = Number(product.price) || 0;
          const salePrice = Number(product.discountPrice) || 0;
          const price = salePrice > 0 ? salePrice : regularPrice;
          const discount = regularPrice > price && regularPrice > 0
            ? Math.round(((regularPrice - price) / regularPrice) * 100)
            : 0;

          return (
            <article className="wishlist-row" key={id}>
              <Link to={`/product/details/${id}`} className="wishlist-image">
                <img src={product.images?.[0] || product.image || ''} alt={product.name || 'Product'} />
              </Link>
              <div className="wishlist-product-info">
                <Link to={`/product/details/${id}`} className="wishlist-product-title">{product.name}</Link>
                {product.variantLabel && <small className="wishlist-option">{product.variantLabel}</small>}
                <div className="wishlist-pricing">
                  <strong>₹{price.toLocaleString('en-IN')}</strong>
                  {regularPrice > price && <del>₹{regularPrice.toLocaleString('en-IN')}</del>}
                  {discount > 0 && <span>{discount}% off</span>}
                </div>
              </div>
              <button className="wishlist-remove" type="button" aria-label={`Remove ${product.name} from wishlist`} onClick={() => removeFromWishlist(id)}>
                <DeleteOutlineIcon />
              </button>
            </article>
          );
        })}
      </section>
    </main>
  );
};

export default Wishlist;
