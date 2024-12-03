import React, { useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faMagnifyingGlass, faCartShopping, faMoon, faBars } from '@fortawesome/free-solid-svg-icons';
import { ThemeContext } from '../../contexts/ThemeContext';
import { images } from '../../images';
import './Header.css';

const Header = ({ cartCount }) => {
  const { toggleDarkMode } = useContext(ThemeContext);

  return (
    <header>
      <div className="navbar">
        <div className="nav-logo border">
          <div className="logo" style={{ backgroundImage: `url(${images.amazonLogo})` }}></div>
        </div>

        <div className="nav-address border">
          <p className="add-first">Deliver to</p>
          <div className="add-icon">
            <FontAwesomeIcon icon={faLocationDot} />
            <p className="add-second">India</p>
          </div>
        </div>

        <div className="nav-search">
          <select className="search-select">
            <option>All</option>
            <option>Arts & Crafts</option>
            <option>Automotive</option>
            <option>Baby</option>
            <option>Beauty & Personal Care</option>
            <option>Books</option>
            <option>Computers</option>
            <option>Digital Music</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home & Kitchen</option>
          </select>
          <input placeholder="Search Amazon" className="search-input" />
          <div className="search-icon">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
        </div>

        <div className="nav-sign-in border">
          <p><span>Hello, sign in</span></p>
          <p className="nav-second">Account & Lists</p>
        </div>

        <div className="nav-return border">
          <p><span>Returns</span></p>
          <p className="nav-second">& Orders</p>
        </div>

        <div className="nav-cart border">
          <FontAwesomeIcon icon={faCartShopping} />
          <span className="cart-count">{cartCount}</span>
          Cart
        </div>

        <div className="dark-mode-toggle border" onClick={toggleDarkMode}>
          <FontAwesomeIcon icon={faMoon} />
        </div>
      </div>

      <div className="panel">
        <div className="panel-all">
          <FontAwesomeIcon icon={faBars} />
          All
        </div>

        <div className="panel-ops">
          <p>Today's Deals</p>
          <p>Customer Service</p>
          <p>Registry</p>
          <p>Gift Cards</p>
          <p>Sell</p>
        </div>
        <div className="panel-deals">
          <p>Shop deals in Electronics</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
