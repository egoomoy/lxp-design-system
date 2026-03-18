import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GNB } from '@/widgets/gnb/GNB';
import { Footer } from '@/widgets/footer/Footer';
import { CatalogPage } from '@/pages/catalog/CatalogPage';
import { CombinatorPage } from '@/pages/combinator/CombinatorPage';
import { PreviewPage } from '@/pages/preview/PreviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/preview" element={<PreviewPage />} />
        <Route
          path="*"
          element={
            <div className="flex min-h-screen flex-col bg-white text-gray-900">
              <GNB />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Navigate to="/combinator" replace />} />
                  <Route path="/combinator" element={<CombinatorPage />} />
                  <Route path="/catalog" element={<CatalogPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
