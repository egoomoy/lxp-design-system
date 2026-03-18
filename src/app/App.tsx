import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-950 text-white">
        <Routes>
          <Route path="/" element={<Navigate to="/combinator" replace />} />
          <Route path="/combinator" element={<div className="p-6">Combinator</div>} />
          <Route path="/catalog" element={<div className="p-6">Catalog</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
