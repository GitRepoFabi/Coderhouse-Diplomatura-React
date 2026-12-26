import { CartContext } from './CartContext'
import { useState, useEffect } from 'react'

function CartProvider({ children }) {
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []) 

    useEffect(() => {
        localStorage.setItem('cart',JSON.stringify(cart))
    }, [cart])

    const inCart = (item) => cart.some(cartItem => cartItem.id === item.id)

    const addToCart = item => {
        setCart((prev) => {
            const isInCart = prev.some((cartItem) => cartItem.id === item.id);
            if (isInCart) {
                return prev.map((cartItem) =>
                    cartItem.id === item.id
                        ? { ...cartItem, count: cartItem.count + item.count }
                        : cartItem
                )
            }
            return [...prev, item]
        })
    }

    const getCartCount = () => cart.reduce((acc, current) => acc + current.count, 0)

    const increaseItem = (item) => {
        if (item.count < item.stock) {
            setCart((prev) => {
                const isInCart = prev.some((cartItem) => cartItem.id === item.id);
                if (isInCart) {
                    return prev.map((cartItem) =>
                        cartItem.id === item.id
                            ? { ...cartItem, count: cartItem.count + 1 }
                            : cartItem
                    );
                }
                return [...prev, item];
            });
        } else {
            alert('Stock máximo alcanzado')
        }
    }

    const decreaseItem = (item) => {
        if (item.count > 1) {
            setCart((prev) => {
                const isInCart = prev.some((cartItem) => cartItem.id === item.id);
                if (isInCart) {
                    return prev.map((cartItem) =>
                        cartItem.id === item.id
                            ? { ...cartItem, count: cartItem.count - 1 }
                            : cartItem
                    );
                }
                return [...prev, item];
            });
        }

    }

    const removeItem = (item) => {
        const cartCopy = cart.filter(cartItem => cartItem.id !== item.id)
        setCart(cartCopy)
    }

    const clearCart = () => setCart([])

    const value = {
        cart,
        addToCart,
        getCartCount,
        increaseItem,
        decreaseItem,
        removeItem,
        clearCart
    }

    return (
        <CartContext value={value}>
            {children}
        </CartContext>
    )
}

export default CartProvider