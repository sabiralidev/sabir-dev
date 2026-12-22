import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from './components/Common/Analytics';
import { SEO } from './components/Common/SEO';
import { ProjectPage } from './components/ProjectsSection/ProjectPage';

const PortfolioPage = lazy(() => import('./PortfolioPage'));

const App: React.FC = () => (
  <BrowserRouter>
    <Analytics />
    <Routes>
      <Route path="/" element={
        <Suspense fallback={<p role="status" className="p-6 text-zinc-300">Loading portfolio…</p>}>
          <PortfolioPage />
        </Suspense>
      } />
      <Route path="/projects/:slug" element={<ProjectPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);

const NotFoundPage: React.FC = () => (
  <main className="flex min-h-screen items-center justify-center px-5 text-center">
    <SEO
      title="404 | Sabir Ali"
      description="The requested page could not be found."
      canonical="https://sabiralidev.com/404"
      noindex
    />
    <div className="max-w-lg">
      <p className="mono mb-4 text-xs uppercase tracking-[0.18em] text-zinc-500">404 · Page not found</p>
      <h1 className="text-4xl font-semibold tracking-tight text-white">This page is not available.</h1>
      <p className="mt-4 text-zinc-400">Return to the portfolio to continue exploring Sabir Ali's work.</p>
      <a href="/" className="mt-8 inline-flex border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">
        Back to portfolio
      </a>
    </div>
  </main>
);

export default App;
