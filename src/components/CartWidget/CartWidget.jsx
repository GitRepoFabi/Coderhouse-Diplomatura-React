import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router"

import { useCart } from '../../hooks/useCart'


const CartWidget = () => {
  const navigate = useNavigate()
  const { getCartCount } = useCart()
  const cartCount = getCartCount()
  return (
    <div>
      <FaShoppingCart onClick={() => navigate('/cart')} />
      <span>{cartCount}</span>
    </div>
  );
};

export default CartWidget;
