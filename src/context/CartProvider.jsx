import { CartContext } from './CartContext'
import { useState } from 'react'

function CartProvider({ children }) {
    const [cart, setCart] = useState([])

    const addToCart = item => {
        setCart((prev) => {
            const isInCart = prev.some((cartItem) => cartItem.id === item.id);
            if (isInCart) {
                return prev.map((cartItem) =>
                    cartItem.id === item.id
                        ? { ...cartItem, count: cartItem.count + item.count }
                        : cartItem
                );
            }
            return [...prev, item];
        });
    }

    const getCartCount = () => cart.reduce((acc, current) => acc + current.count, 0)


    return (
        <CartContext value={{ cart, addToCart, getCartCount }}>
            {children}
        </CartContext>
    )
}

export default CartProvider