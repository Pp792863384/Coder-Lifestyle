import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from './Products.module.css';
import { useCart } from '../../context/CartContext.jsx';
import { getCurrentUser } from '../../utils/auth';

const Products = ({ showNavbar = true, showFooter = true }) => {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [highlightedProduct, setHighlightedProduct] = useState(null);
  const [authPrompt, setAuthPrompt] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

  useEffect(() => {
    const handleStorage = () => {
      setCurrentUser(getCurrentUser());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Dummy products array
  const [products] = useState([
    {
      id: 1,
      name: 'boAt Rockerz 450 Pro',
      category: 'Headphones',
      price: 1999,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 1245,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/rockerz-450-pro_600x.png',
      description: 'Wireless On-Ear Headphones with 40mm Drivers',
      inStock: true,
      badge: 'Bestseller'
    },
    {
      id: 2,
      name: 'boAt Airdopes 131',
      category: 'Earbuds',
      price: 1299,
      originalPrice: 1999,
      rating: 4.3,
      reviews: 892,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/airdopes-131_600x.png',
      description: 'True Wireless Earbuds with 13mm Drivers',
      inStock: true,
      badge: 'New'
    },
    {
      id: 3,
      name: 'boAt Stone 352',
      category: 'Speaker',
      price: 1499,
      originalPrice: 2499,
      rating: 4.7,
      reviews: 2156,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/stone-352_600x.png',
      description: '5W Bluetooth Speaker with 10H Playback',
      inStock: true,
      badge: 'Popular'
    },
    {
      id: 4,
      name: 'boAt Rockerz 255 Pro+',
      category: 'Neckband',
      price: 1499,
      originalPrice: 1999,
      rating: 4.4,
      reviews: 634,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/rockerz-255-pro-plus_600x.png',
      description: 'Neckband with ASAP Charge & 10mm Drivers',
      inStock: true,
      badge: null
    },
    {
      id: 5,
      name: 'boAt BassHeads 242',
      category: 'Earphones',
      price: 599,
      originalPrice: 999,
      rating: 4.2,
      reviews: 3421,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/bassheads-242_600x.png',
      description: 'Wired Earphones with 10mm Drivers',
      inStock: true,
      badge: 'Bestseller'
    },
    {
      id: 6,
      name: 'boAt Wave Call 2',
      category: 'Smartwatch',
      price: 1999,
      originalPrice: 3999,
      rating: 4.6,
      reviews: 1876,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/wave-call-2_600x.png',
      description: 'Smart Watch with 1.69" Display & BT Calling',
      inStock: true,
      badge: 'Hot'
    },
    {
      id: 7,
      name: 'boAt Airdopes 441',
      category: 'Earbuds',
      price: 1799,
      originalPrice: 2999,
      rating: 4.5,
      reviews: 1123,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/airdopes-441_600x.png',
      description: 'True Wireless with ENx™ Technology',
      inStock: true,
      badge: null
    },
    {
      id: 8,
      name: 'boAt Immortal 1000D',
      category: 'Gaming',
      price: 2999,
      originalPrice: 4999,
      rating: 4.8,
      reviews: 456,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/immortal-1000d_600x.png',
      description: 'Gaming Headset with 50mm Drivers',
      inStock: true,
      badge: 'New'
    },
    {
      id: 9,
      name: 'boAt Stone 650',
      category: 'Speaker',
      price: 2999,
      originalPrice: 4999,
      rating: 4.6,
      reviews: 789,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/stone-650_600x.png',
      description: '10W Bluetooth Speaker with RGB Lights',
      inStock: true,
      badge: 'Popular'
    },
    {
      id: 10,
      name: 'boAt Airdopes 161',
      category: 'Earbuds',
      price: 999,
      originalPrice: 1499,
      rating: 4.3,
      reviews: 2345,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/airdopes-161_600x.png',
      description: 'True Wireless with 13mm Drivers',
      inStock: true,
      badge: 'Bestseller'
    },
    {
      id: 11,
      name: 'boAt Rockerz 518',
      category: 'Headphones',
      price: 2499,
      originalPrice: 3999,
      rating: 4.7,
      reviews: 567,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/rockerz-518_600x.png',
      description: 'Wireless Over-Ear Headphones with ANC',
      inStock: false,
      badge: 'Out of Stock'
    },
    {
      id: 12,
      name: 'boAt BassHeads 900',
      category: 'Earphones',
      price: 899,
      originalPrice: 1299,
      rating: 4.4,
      reviews: 1890,
      image: 'https://cdn.shopify.com/s/files/1/0057/8938/4802/products/bassheads-900_600x.png',
      description: 'Wired Earphones with Tangle-Free Cable',
      inStock: true,
      badge: null
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  // Get unique categories
  const categories = ['All', ...new Set(products.map(product => product.category))];

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'popular':
        default:
          return b.reviews - a.reviews;
      }
    });

  const handleAddToCart = (product) => {
    addToCart(product);
    setHighlightedProduct(product.id);
    setTimeout(() => setHighlightedProduct(null), 2000);
  };

  const handleAddToCartClick = (product, inCart) => {
    if (!currentUser) {
      setAuthPrompt(true);
      setTimeout(() => setAuthPrompt(false), 4000);
      return;
    }

    if (inCart) {
      navigate('/cart');
      return;
    }

    handleAddToCart(product);
  };

  const handleWishlist = (productId) => {
    console.log('Added to wishlist:', productId);
    // Wishlist logic here
  };

  return (
    <div className={styles.productsPage}>
      {showNavbar && <Navbar />}
      
      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Our Products</h1>
          <p className={styles.pageSubtitle}>Discover premium audio products for your lifestyle</p>
        </div>

        {/* Filters and Search */}
        <div className={styles.filtersSection}>
          <div className={styles.searchBar}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filterControls}>
            <div className={styles.categoryFilter}>
              <label>Category:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={styles.select}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className={styles.sortFilter}>
              <label>Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.select}
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className={styles.resultsInfo}>
          <p>Showing {filteredProducts.length} of {products.length} products</p>
        </div>

        {/* Products Grid */}
        <div className={styles.productsGrid}>
          {filteredProducts.map((product) => {
            const inCart = isInCart(product.id);
            const cardClasses = `${styles.productCard} ${
              highlightedProduct === product.id ? styles.productAdded : ''
            }`;
            return (
              <div key={product.id} className={cardClasses}>
              {product.badge && (
                <span className={`${styles.badge} ${product.badge === 'Out of Stock' ? styles.badgeOutOfStock : ''}`}>
                  {product.badge}
                </span>
              )}
              
              <div className={styles.productImage}>
                <img src={product.image} alt={product.name} />
                <div className={styles.productOverlay}>
                  <button
                    className={styles.quickViewBtn}
                    onClick={() => console.log('Quick view:', product.id)}
                  >
                    Quick View
                  </button>
                  <button
                    className={styles.wishlistBtn}
                    onClick={() => handleWishlist(product.id)}
                    aria-label="Add to wishlist"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                </div>
              </div>

              <div className={styles.productInfo}>
                <p className={styles.productCategory}>{product.category}</p>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productDescription}>{product.description}</p>

                <div className={styles.productRating}>
                  <div className={styles.stars}>
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill={i < Math.floor(product.rating) ? "#FFD700" : "none"}
                        stroke={i < Math.floor(product.rating) ? "#FFD700" : "#ddd"}
                        strokeWidth="2"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    ))}
                  </div>
                  <span className={styles.ratingText}>
                    {product.rating} ({product.reviews.toLocaleString()})
                  </span>
                </div>

                <div className={styles.productPrice}>
                  <span className={styles.currentPrice}>₹{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</span>
                  )}
                  {product.originalPrice && (
                    <span className={styles.discount}>
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>

                <button
                  className={`${styles.addToCartBtn} ${!product.inStock ? styles.outOfStock : ''} ${
                    inCart ? styles.inCart : ''
                  }`}
                  onClick={() => handleAddToCartClick(product, inCart)}
                  disabled={!product.inStock}
                >
                  {product.inStock ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      </svg>
                      {!currentUser ? 'Sign in to Buy' : inCart ? 'Go to Cart' : 'Add to Cart'}
                    </>
                  ) : (
                    'Out of Stock'
                  )}
                </button>
              </div>
            </div>
            );
          })}
        </div>

        {highlightedProduct && (
          <div className={styles.cartToast} role="status" aria-live="polite">
            <span>Added to cart successfully.</span>
            <Link to="/cart">View Cart</Link>
          </div>
        )}

        {authPrompt && (
          <div className={`${styles.cartToast} ${styles.authToast}`} role="alert">
            <span>Please sign in to add items to your cart.</span>
            <Link to="/signin">Sign In</Link>
          </div>
        )}

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className={styles.emptyState}>
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
      {showFooter && <Footer />}
    </div>
  );
};

export default Products;

