import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ProductDetail from './pages/ProductDetail';
import Offers from './pages/Offers';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import Wishlist from './pages/Wishlist';
import Account from './pages/Account';
import About from './pages/About';
import Journal from './pages/Journal';
import ArticleDetail from './pages/ArticleDetail';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Info from './pages/Info';
import NotFound from './pages/NotFound';

/**
 * Use clean URLs when served over HTTP(S). Fall back to hash routing when the
 * build is opened directly from disk (file://) or inside a sandboxed frame,
 * so every route keeps working in the single-file production build.
 */
const needsHashRouter =
  typeof window !== 'undefined' &&
  (window.location.protocol === 'file:' ||
    window.location.protocol === 'about:' ||
    window.location.origin === 'null');

const Router = needsHashRouter ? HashRouter : BrowserRouter;

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Router>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="menu" element={<Menu />} />
              <Route path="dish/:slug" element={<ProductDetail />} />
              <Route path="offers" element={<Offers />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="track" element={<OrderTracking />} />
              <Route path="track/:ref" element={<OrderTracking />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="account" element={<Account />} />
              <Route path="about" element={<About />} />
              <Route path="journal" element={<Journal />} />
              <Route path="journal/:slug" element={<ArticleDetail />} />
              <Route path="contact" element={<Contact />} />
              <Route path="faq" element={<FAQ />} />
              <Route path="delivery-info" element={<Info page="delivery" />} />
              <Route path="refund-policy" element={<Info page="refund" />} />
              <Route path="allergen-info" element={<Info page="allergen" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;
