/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import Layout from './components/Layout';
import Explore from './pages/Explore';
import Search from './pages/Search';
import AddListing from './pages/AddListing';
import ListingDetail from './pages/ListingDetail';
import CalculatorPage from './pages/CalculatorPage';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Explore />} />
            <Route path="/search" element={<Search />} />
            <Route path="/add-listing" element={<AddListing />} />
            <Route path="/listing/:id" element={<ListingDetail />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/favorites" element={<div className="py-20 text-center text-slate-400 font-bold">Favorites coming soon</div>} />
            <Route path="/profile" element={<div className="py-20 text-center text-slate-400 font-bold">Profile coming soon</div>} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}
