import { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const rejectCookies = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-slide-up">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-2xl border border-slate-200 p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center">
              <Cookie className="w-6 h-6 text-white" />
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Uso de Cookies
            </h3>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Utilizamos cookies propias y de terceros para mejorar tu experiencia de navegación,
              analizar el tráfico del sitio y personalizar el contenido. Puedes aceptar todas las
              cookies o configurar tus preferencias. Para más información, consulta nuestra{' '}
              <a href="#cookies" className="text-slate-900 font-semibold hover:underline">
                Política de Cookies
              </a>.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={acceptCookies}
                className="px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
              >
                Aceptar todas
              </button>
              <button
                onClick={rejectCookies}
                className="px-6 py-3 bg-slate-100 text-slate-900 rounded-lg font-semibold hover:bg-slate-200 transition-colors"
              >
                Rechazar
              </button>
              <a
                href="#cookies"
                className="px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-50 transition-colors border border-slate-200 text-center"
              >
                Configurar
              </a>
            </div>
          </div>

          <button
            onClick={rejectCookies}
            className="flex-shrink-0 text-slate-400 hover:text-slate-900 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
