import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GNB } from '@/widgets/gnb/GNB';
import { Footer } from '@/widgets/footer/Footer';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-gray-950 text-white">
        <GNB />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/combinator" replace />} />
            <Route path="/combinator" element={<div className="p-6">Combinator</div>} />
            <Route path="/catalog" element={<div className="p-6">Catalog</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
