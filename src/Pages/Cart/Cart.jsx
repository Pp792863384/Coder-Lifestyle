import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import styles from './Cart.module.css'
import { useCart } from '../../context/CartContext.jsx'

const Cart = () => {
  const {
    cartItems,
    cartSubtotal,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart()

  const shippingThreshold = 2999
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= shippingThreshold ? 0 : 99
  const savings = cartItems.reduce((total, item) => {
    if (!item.originalPrice) return total
    return total + (item.originalPrice - item.price) * item.quantity
  }, 0)
  const totalPayable = cartSubtotal + shippingFee

  const handleQuantityChange = (id, diff) => {
    const item = cartItems.find((cartItem) => cartItem.id === id)
    if (!item) return
    updateQuantity(id, item.quantity + diff)
  }

  return (
    <div className={styles.cartPage}>
      <Navbar />
      <div className={styles.wrapper}>
        <header className={styles.hero}>
          <div>
            <p className={styles.kicker}>Shopping Cart</p>
            <h1>Your Tribe Picks</h1>
            <p className={styles.subtitle}>
              {cartCount > 0
                ? `You have ${cartCount} item${cartCount > 1 ? 's' : ''} ready to ship.`
                : 'Your cart is empty. Start building your dream audio stack.'}
            </p>
          </div>
          {cartCount > 0 && (
            <button className={styles.clearButton} onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </header>

        {cartCount === 0 ? (
          <div className={styles.emptyState}>
            <img
              src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/boat-empty-cart.svg"
              alt="Empty cart"
            />
            <h2>Your cart is waving at you 👋</h2>
            <p>Add products you love and they will show up here for a quick checkout.</p>
            <Link to="/products" className={styles.shopButton}>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className={styles.cartContent}>
            <div className={styles.itemsPanel}>
              {cartItems.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemImage}>
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className={styles.itemDetails}>
                    <div className={styles.itemHeader}>
                      <div>
                        <p className={styles.itemCategory}>{item.category}</p>
                        <h3>{item.name}</h3>
                      </div>
                      <button
                        className={styles.removeButton}
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>
                    <p className={styles.itemDescription}>{item.description}</p>
                    <div className={styles.itemMeta}>
                      <div className={styles.priceBlock}>
                        <span className={styles.currentPrice}>₹{(item.price * item.quantity).toLocaleString()}</span>
                        {item.originalPrice && (
                          <span className={styles.originalPrice}>
                            ₹{(item.originalPrice * item.quantity).toLocaleString()}
                          </span>
                        )}
                      </div>
                      <div className={styles.quantityControls}>
                        <button onClick={() => handleQuantityChange(item.id, -1)} disabled={item.quantity === 1}>
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className={styles.summaryPanel}>
              <h2>Order Summary</h2>
              <div className={styles.summaryRow}>
                <span>Subtotal ({cartCount} items)</span>
                <span>₹{cartSubtotal.toLocaleString()}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee}`}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Savings</span>
                <span className={styles.savings}>- ₹{savings.toLocaleString()}</span>
              </div>
              <div className={styles.divider}></div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>₹{totalPayable.toLocaleString()}</span>
              </div>
              <p className={styles.deliveryNote}>
                {shippingFee === 0
                  ? 'Woohoo! You’ve unlocked free shipping.'
                  : `Add items worth ₹${(shippingThreshold - cartSubtotal).toLocaleString()} more for free shipping.`}
              </p>
              <button className={styles.checkoutButton}>Proceed to Checkout</button>
              <p className={styles.secureText}>Secure checkout • UPI • Cards • No Cost EMI</p>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}

export default Cart

