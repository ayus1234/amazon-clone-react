import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header/Header';
import ProductCard from './components/ProductCard/ProductCard';
import { images } from './images';
import './App.css';

const products = [
  { id: 1, title: 'Clothes and Apparels', image: images.box1Image },
  { id: 2, title: 'Health and Personal Care', image: images.box2Image },
  { id: 3, title: 'Furniture', image: images.box3Image },
  { id: 4, title: 'Electronics and Devices', image: images.box4Image },
  { id: 5, title: 'Beauty Picks', image: images.box5Image },
  { id: 6, title: 'Pet Care', image: images.box6Image },
  { id: 7, title: 'New Arrival in Toys', image: images.box7Image },
  { id: 8, title: 'Discover Fashion Trends', image: images.box8Image },
];

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prevCount => prevCount + 1);
  };

  return (
    <ThemeProvider>
      <div className="App">
        <Header cartCount={cartCount} />
        
        <main>
          <div className="hero-section" style={{ backgroundImage: `url(${images.heroImage})` }}>
            <div className="hero-msg">
              <p>
                You are on amazon.com. You can also shop on Amazon India for millions of products with fast local delivery.
                <a href="#"> Click here to go to amazon.in</a>
              </p>
            </div>
          </div>

          <div className="shop-section">
            {products.map(product => (
              <ProductCard
                key={product.id}
                title={product.title}
                image={product.image}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </main>

        <footer>
          <div className="foot-panel1">
            <p className="border">Back to Top</p>
          </div>
          {/* Footer content */}
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
