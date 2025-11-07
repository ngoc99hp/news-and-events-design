import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ArticlesPage } from './components/ArticlesPage';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { EventsPage } from './components/EventsPage';
import { EventDetailPage } from './components/EventDetailPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { AdminSidebar } from './components/AdminSidebar';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminArticlesPage } from './components/AdminArticlesPage';
import { AdminArticleEditPage } from './components/AdminArticleEditPage';
import { Toaster } from './components/ui/sonner';

type Page =
  | 'home'
  | 'articles'
  | 'article-detail'
  | 'events'
  | 'event-detail'
  | 'about'
  | 'contact'
  | 'admin'
  | 'admin-articles'
  | 'admin-article-edit'
  | 'admin-events'
  | 'admin-settings';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedId, setSelectedId] = useState<string | undefined>();

  const handleNavigate = (page: string, id?: string) => {
    setCurrentPage(page as Page);
    setSelectedId(id);
    window.scrollTo(0, 0);
  };

  const isAdminPage = currentPage.startsWith('admin');

  return (
    <div className="min-h-screen bg-gray-50">
      {isAdminPage ? (
        <div className="flex">
          <AdminSidebar currentPage={currentPage} onNavigate={handleNavigate} />
          <div className="flex-1 min-h-screen bg-gray-50">
            {currentPage === 'admin' && <AdminDashboard />}
            {currentPage === 'admin-articles' && (
              <AdminArticlesPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'admin-article-edit' && (
              <AdminArticleEditPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'admin-events' && (
              <div className="p-8">
                <h1 className="text-gray-900 mb-2">Quản lý sự kiện</h1>
                <p className="text-gray-600">
                  Trang quản lý sự kiện - Coming soon
                </p>
              </div>
            )}
            {currentPage === 'admin-settings' && (
              <div className="p-8">
                <h1 className="text-gray-900 mb-2">Cài đặt</h1>
                <p className="text-gray-600">
                  Trang cài đặt - Coming soon
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
          <main>
            {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
            {currentPage === 'articles' && (
              <ArticlesPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'article-detail' && (
              <ArticleDetailPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'events' && (
              <EventsPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'event-detail' && (
              <EventDetailPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'contact' && <ContactPage />}
          </main>
          <Footer />
        </>
      )}
      <Toaster />
    </div>
  );
}

export default App;
