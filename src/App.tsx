import './App.css';
import './global.scss';
import AppRoutes from './AppRoutes';
import CookieBanner from './components/CookieBanner/CookieBanner';
import { useEffect, useState } from 'react';
import { enableAnalytics, getCookiesPref } from './utils/utils';
import { useLocation, useNavigate } from 'react-router-dom';

function App() {
  // we have to show cookies consent banner, if it is not provided or it was auto dismissed
  const cookiesPrefs = getCookiesPref();
  const [showCookieBanner, setShowCookieBanner] = useState<boolean>(!cookiesPrefs);
  const navigate = useNavigate();
  const { hash } = useLocation();

  useEffect(() => {
    if (cookiesPrefs?.analytics) {
      enableAnalytics();
    }
  }, [cookiesPrefs]);

  useEffect(() => {
    // add event listener for when user clicks on notification
    if (!('serviceWorker' in navigator)) return;

    const onMessage = (event: MessageEvent) => {
      if (event.data?.type !== 'NOTIFICATION_CLICK') return;
      const notification = event.data.notification;

      if (notification.type === 'CHAT_MESSAGE') {
        navigate(`/chat?cid=${notification.chatId}`);
      }
    };

    navigator.serviceWorker.addEventListener('message', onMessage);
    return () => {
      navigator.serviceWorker.removeEventListener('message', onMessage);
    };
  }, [navigate]);

  useEffect(() => {
    if (!hash) return;

    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }
  }, [hash]);

  console.log('VITE_BED_URL', import.meta.env.VITE_BED_URL);
  console.log('VITE_BED_API_URL', import.meta.env.VITE_BED_API_URL);
  console.log('VITE_GOOGLE_CLIENT_ID', import.meta.env.VITE_GOOGLE_CLIENT_ID);

  return (
    <div className="w-screen min-h-screen">
      <AppRoutes setShowCookieBanner={setShowCookieBanner} />

      {showCookieBanner && <CookieBanner setShowCookieBanner={setShowCookieBanner} />}
    </div>
  );
}

export default App;
