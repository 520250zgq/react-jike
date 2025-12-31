import React from 'react';
import ReactDOM from 'react-dom/client';
import router from './router';
import { RouterProvider } from 'react-router-dom';

// 导入store
import store from './store';
import { Provider } from 'react-redux';

// 导入第三方库normaliz.css
import 'normalize.css';
import './index.scss'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);

