import React, { useEffect, useState } from "react";
import { useCartContext } from "../../context/CartContext";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import "./CartProducts.css";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";
import { fetchDataFromApi, deleteData } from "../../utils/Api";

const CartProducts = ({ product }) => {
  // use the custom hook without passing an argument
  const { myCart, dispatch } = useCartContext();
  const [cartData, setCartData] = useState([]);

  // Helpers to get consistent id/productId
  const itemId = product?.id ?? product?.productId; // prefer id but fall back to productId
  const qty = product?.quantity ?? 1;
  const unitPrice = Number(product?.price) || 0;

  const Increase = (id) => {
    const index = myCart.findIndex((p) => p.id === id);
    if (index === -1) return;
    const item = myCart[index];
    const currentQty = item.quantity || 1;
    if (currentQty < 10) {
      dispatch({ type: "Increase", id });
      console.log("Increased: " + id);
    }
  };

  const Decrease = (id) => {
    const index = myCart.findIndex((p) => p.id === id);
    if (index === -1) return;
    const item = myCart[index];
    const currentQty = item.quantity || 1;
    if (currentQty > 1) {
      dispatch({ type: "Decrease", id });
      console.log("Decreased: " + id);
    }
  };

  // Pass id to handler and call API with id (or productId if your backend expects that shape)
  const removeItem = async (id) => {
    // find the item locally (safety)
    const index = myCart.findIndex((p) => p.id === id || p.productId === id);
    const item = index !== -1 ? myCart[index] : null;

    // choose API id param: prefer item.productId if available, else id
    const apiParam = item?.id ?? id;
    
    try {
      // call server to remove the item
      await deleteData(`/api/cart/${apiParam}`, {
        method: "DELETE",
      });

      // update global cart state (reducer expects the id used in state, which is `id`)
      dispatch({ type: "Remove", id });
    } catch (err) {
      console.error("Failed to remove item:", err);
      alert("Error removing item!");
    }
  };

  return (
    <div>
      <div className="table w-100 mt-0">
        <table className="table align-middle mt-0 pt-0">
          <tbody className="tbody">
            <tr className="text-center cart-row">
              <td className="text-start" style={{ width: "280px" }}>
                <div className="d-flex productBox">
                  <div className="imgWrapper_cart mr-3 mb-0">
                    <Link to={`/product/details/${itemId}`}>
                      <img
                        src={product?.image}
                        className="img-fluid image_cart"
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                          borderRadius: "5px",
                          marginRight: "50px",
                        }}
                        alt={product?.productTitle || "product"}
                      />
                    </Link>
                  </div>

                  <div className="info" style={{ width: "250px" }}>
                    <h6 className="mb-1">
                      {(product?.productTitle ?? product?.name ?? "").substr(
                        0,
                        25
                      ) + "..."}
                    </h6>

                    <Rating
                      name="half-rating-read"
                      defaultValue={product?.rating}
                      precision={0.5}
                      readOnly
                    />
                  </div>
                </div>
              </td>

              <td className="item_td" style={{ width: "250px" }}>
                <div className="d-flex flex-column">
                  <span className="newPrice text-danger fw-bold">
                    Rs.{product?.price}
                  </span>
                  <del className="oldPrice small text-muted">Rs.{unitPrice}</del>
                </div>
              </td>

              <td className="item_td" style={{ width: "180px" }}>
                <div className="buttons d-flex justify-content-center align-items-center">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => Decrease(itemId)}
                  >
                    −
                  </button>
                  <span className="mx-2 fw-bold">{qty}</span>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => Increase(itemId)}
                  >
                    +
                  </button>
                </div>
              </td>

              <td className="fw-bold item_td" style={{ width: "180px" }}>
                Rs.{unitPrice * qty}
              </td>

              <td className="item_td" style={{ width: "180px" }}>
                <button
                  className="btn btn-sm btn-danger btn_remove"
                  onClick={() => removeItem(itemId)}
                >
                  <DeleteForeverIcon />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CartProducts;
