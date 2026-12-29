
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')
  const [cart, setCart] = useState([])

  const products = [
    { id: 1, name: 'Casual T-Shirt', price: 599, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
    { id: 2, name: 'Stylish Dress', price: 1299, image: 'https://www.hayakalos.com/cdn/shop/files/Beige_Luxe_Felicity_Modest_Elegant_Formal_Dress2.jpg?v=1769789588&width=1536'},
    { id: 3, name: 'Classic Handbag', price: 999, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400' },
    { id: 4, name: 'Casual Sneakers', price: 1499, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' }
  ]

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(response => response.json())
      .then(() => setApiStatus('API Connected'))
      .catch(() => setApiStatus('API Disconnected'))
  }, [])

  return (
    <div>
      <nav>
        <h2>Fashion Store</h2>
        <div>
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
          <a href="#contact">Contact</a>
          <a href="#products">Cart ({cart.length})</a>
        </div>
        <span className="api-status">{apiStatus}</span>
      </nav>

      <main>
        <section className="hero">
          <h1>Welcome to Fashion Store!</h1>
          <p>Discover the latest fashion and lifestyle trends.</p>
          <a href="#products" className="shop-button">Shop Now</a>
        </section>

        <section id="categories">
          <h2>Our Categories</h2>
          <div className="products">
            {['Men’s Fashion', 'Women’s Fashion', 'Accessories', 'Footwear'].map(category => (
              <div className="product-card" key={category}>
                <h3>{category}</h3>
                <p>Explore our latest collection.</p>
              </div>
            ))}
          </div>
        </section>

        <section id="products">
          <h2>Featured Products</h2>
          <div className="products">
            {products.map(product => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
                <button onClick={() => setCart([...cart, product])}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact Us</h2>
          <p>Thank you for visiting Fashion Store!</p>
        </section>
      </main>

      <footer>
        <p>© 2026 Fashion Store. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App
