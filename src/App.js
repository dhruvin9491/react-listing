import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Home from './containers/Home';
import Error from './containers/Error';
import ProductsList from './containers/ProductsList';
import ProductDetails from './containers/ProductDetails';

function App(props) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<Home />} />
        <Route path={'/products'} element={<ProductsList />} />
        <Route path={'/products/:id'} element={<ProductDetails />} />
        <Route path={'/*'} element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;