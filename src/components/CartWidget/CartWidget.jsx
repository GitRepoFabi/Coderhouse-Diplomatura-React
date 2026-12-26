import { FaShoppingCart } from "react-icons/fa";
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext'
import { useNavigate } from "react-router"


const CartWidget = () => {
  const navigate = useNavigate()
  const { getCartCount } = useContext(CartContext)
  const cartCount = getCartCount()
  return (
    <div>
      <FaShoppingCart onClick={() => navigate('/cart')} />
      <span>{cartCount}</span>
    </div>
  );
};

export default CartWidget;
