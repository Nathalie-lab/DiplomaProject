//стили для всего сайта
import './App.css';

//Нужно для переключения страничек
import { Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

//подключаем все компоненты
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
  /* useLocation следит за сменой адреса */
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // массив для корзины, который изначально пустой
  const [cart, setCart] = useState([]);

  // текст всплывающего окошка при добавлении товара в корзину
  const [message, setMessage] = useState('');

  function addToCart(product) {
  // берем все уже лежащие товары в корзине и плюсует туда новый продукт  
    setCart([...cart, product]);
  // когда кладем товар в массив, показывается окошко на 2 секунды  
    setMessage(`${product.brand} ${product.name} добавлен в корзину`);
    setTimeout(() => setMessage(''), 2000);
  }

  // удаляем товар по его индексу в списке - прикрепить функцию к крестику в корзине
  //.filter() проходит по всем товарам в корзине и оставляет только те, чей порядковый номер (index) не равен (!==) номеру удаляемого товара (removeIndex)
  function removeFromCart(removeIndex) {
    setCart(cart.filter((_, index) => index !== removeIndex));
  }
  //первый параметр -сам товар - не нужен ставится прочерк, индекс-текущий номер в массиве-нужен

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
      {/* для пропсов передаю массив и функции */}
        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} setCart={setCart} />} />
      </Routes>

      {/* Всплывающее окошко - если сообщение есть, то показываем сообщение, если нет, то ничего не рисуется */}
      {message && <div className="cart-flow-window">{message}</div>}
      
      <Footer />

    </div>
  );
}

export default App;