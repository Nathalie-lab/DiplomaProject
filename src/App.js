import './App.css';

//Нужно для переключения страничек
import { Routes, Route, useLocation } from 'react-router-dom';

import { useState, useEffect } from 'react';

import Header from './components/header/Header';
import Map from './components/map/Map';
import Search from './components/search/Search';
import Profile from './components/profile/Profile';
import Cart from './components/cart/Cart';

import Catalog from './components/catalog/Catalog';
import Offers from './components/offers/Offers';
import NewProducts from './components/newProducts/NewProducts';

import Main from './components/main/Main';
import Bar from './components/bar/Bar';
import Section from './components/section/Section';
import Sectiontwo from './components/sectiontwo/Sectiontwo';

import BrandPages from './components/brandPages/BrandPages';
import SinglePage from './components/singlePage/SinglePage';

import Footer from './components/footer/Footer';

function App() {

  /* Должно возвращать к нулевым координатам окна, то есть вверх */
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);


  // 1. Обычный массив корзины
  const [cart, setCart] = useState([]);
  // 2. Текст всплывающего окошка
  const [message, setMessage] = useState('');

  // 3. Просто кладем товар в массив и показываем окошко на 2 секунды
  function addToCart(product) {
    setCart([...cart, product]);
    setMessage(`${product.brand} ${product.name} добавлен в корзину`);
    setTimeout(() => setMessage(''), 2000);
  }

  // 4. Удаляем товар по его номеру в списке
  function removeFromCart(indexToRemove) {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  }


  return (
    <div className="App">
      <Header count={cart.length}/>

      <Routes>
        <Route path='/' element={
          <>
            <Main />
            <Bar />
            <Section addToCart={addToCart}/>
            <Sectiontwo />
          </>
        } />

        <Route path="/brand/:brandName" element={<BrandPages addToCart={addToCart}/>} />
        <Route path="/map" element={<Map />} />
        <Route path="/search" element={<Search />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/product/:parfumeName" element={<SinglePage addToCart={addToCart}/>} />
        <Route path="/catalog" element={<Catalog addToCart={addToCart}/>} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/new-products" element={<NewProducts addToCart={addToCart}/>} />
      
        <Route 
          path="/cart" 
          element={<Cart cart={cart} removeFromCart={removeFromCart} setCart={setCart} />} 
        />

      </Routes>

      {/* Всплывающее окошко */}
      {message && <div className="cart-toast">✓ {message}</div>}

      <Footer />

    </div>
  );
}

export default App;