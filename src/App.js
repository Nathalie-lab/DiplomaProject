import './App.css';

//Нужно для переключения страничек
import { Routes, Route } from 'react-router-dom';

import Header from './components/header/Header';
import Map from './components/map/Map';
import Search from './components/search/Search';
import Profile from './components/profile/Profile';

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
  return (
    <div className="App">
      <Header/>

      <Routes>
        <Route path='/' element={
          <>
          <Main />
          <Bar />
          <Section />
          <Sectiontwo />
          </>
        }/>

        <Route path="/brand/:brandName" element={<BrandPages />} />
        <Route path="/map" element={<Map />} />
        <Route path="/search" element={<Search />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/product/:parfumeName" element={<SinglePage />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/new-products" element={<NewProducts />} />
      </Routes>

      <Footer/>

    </div>
  );
}

export default App;