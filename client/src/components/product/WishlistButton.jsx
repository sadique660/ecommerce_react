import React from 'react';
import IconButton from '@mui/material/IconButton';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useWishlist } from '../../context/WishlistContext';

const WishlistButton = ({ product }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const id = product?.id ?? product?._id;
  const active = isWishlisted(id);

  return (
    <IconButton
      className={`product-wishlist-button${active ? ' is-active' : ''}`}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={active}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleWishlist(product);
      }}
    >
      {active ? <FavoriteIcon /> : <FavoriteBorderOutlinedIcon />}
    </IconButton>
  );
};

export default WishlistButton;
