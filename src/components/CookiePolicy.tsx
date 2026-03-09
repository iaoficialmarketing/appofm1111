import { Cookie, ArrowLeft } from 'lucide-react';

interface CookiePolicyProps {
  onClose: () => void;
}

export default function CookiePolicy({ onClose }: CookiePolicyProps) {
  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-white">
      <div className="min-h-screen">
        <div className="sticky top-0 bg-white border-b border-slate-200 z-10">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <button
              onClick={handleClose}
              type="button"
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Volver</span>
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center">
              <Cookie className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Política de Cookies</h1>
          </div>

          <p className="text-slate-600 mb-8">Última actualización: Marzo 2026</p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. ¿Qué son las cookies?</h2>
              <p>
                Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tablet, smartphone) cuando visitas un sitio web. Las cookies permiten que el sitio web recuerde tus acciones y preferencias (como inicio de sesión, idioma, tamaño de fuente y otras preferencias de visualización) durante un período de tiempo, para que no tengas que volver a configurarlas cada vez que regreses al sitio o navegues de una página a otra.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. ¿Qué cookies utilizamos?</h2>
              <p className="mb-6">
                En myonlyfxns.es utilizamos diferentes tipos de cookies según su finalidad:
              </p>

              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-3 text-lg">2.1. Cookies Técnicas (Necesarias)</h3>
                  <p className="mb-3">
                    Son imprescindibles para el correcto funcionamiento del sitio web. Permiten la navegación y el uso de las diferentes opciones o servicios que existen en ella.
                  </p>
                  <div className="bg-white p-4 rounded border border-slate-200">
                    <p className="text-sm"><strong>Finalidad:</strong> Gestión de sesiones, seguridad, funcionalidad básica</p>
                    <p className="text-sm"><strong>Duración:</strong> Sesión o persistentes (máximo 12 meses)</p>
                    <p className="text-sm"><strong>Titular:</strong> myonlyfxns</p>
                    <p className="text-sm"><strong>Consentimiento:</strong> No requiere (técnicamente necesarias)</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-3 text-lg">2.2. Cookies de Preferencias</h3>
                  <p className="mb-3">
                    Permiten recordar información para que accedas al servicio con características que pueden diferenciar tu experiencia de la de otros usuarios (idioma, región, etc.).
                  </p>
                  <div className="bg-white p-4 rounded border border-slate-200">
                    <p className="text-sm"><strong>Finalidad:</strong> Recordar preferencias del usuario</p>
                    <p className="text-sm"><strong>Duración:</strong> 12 meses</p>
                    <p className="text-sm"><strong>Titular:</strong> myonlyfxns</p>
                    <p className="text-sm"><strong>Consentimiento:</strong> Requiere consentimiento</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-3 text-lg">2.3. Cookies de Análisis</h3>
                  <p className="mb-3">
                    Permiten cuantificar el número de usuarios y realizar análisis estadísticos del uso del sitio web para mejorar nuestros servicios.
                  </p>
                  <div className="bg-white p-4 rounded border border-slate-200">
                    <p className="text-sm"><strong>Finalidad:</strong> Análisis estadístico del comportamiento de usuarios</p>
                    <p className="text-sm"><strong>Duración:</strong> 24 meses</p>
                    <p className="text-sm"><strong>Titular:</strong> Google Analytics (tercero)</p>
                    <p className="text-sm"><strong>Consentimiento:</strong> Requiere consentimiento</p>
                    <p className="text-sm mt-2"><strong>Cookies utilizadas:</strong> _ga, _gid, _gat</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-3 text-lg">2.4. Cookies de Marketing</h3>
                  <p className="mb-3">
                    Permiten gestionar de la forma más eficaz posible los espacios publicitarios y personalizar la publicidad según tus intereses.
                  </p>
                  <div className="bg-white p-4 rounded border border-slate-200">
                    <p className="text-sm"><strong>Finalidad:</strong> Publicidad personalizada y remarketing</p>
                    <p className="text-sm"><strong>Duración:</strong> Variable (hasta 24 meses)</p>
                    <p className="text-sm"><strong>Titular:</strong> Google Ads, Facebook Pixel (terceros)</p>
                    <p className="text-sm"><strong>Consentimiento:</strong> Requiere consentimiento</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Cookies de Terceros</h2>
              <p className="mb-4">
                Algunos servicios externos almacenan cookies en tu dispositivo cuando visitas nuestro sitio web. Estos servicios incluyen:
              </p>
              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-2">Google Analytics</h3>
                  <p className="text-sm mb-2">
                    Servicio de análisis web que nos ayuda a entender cómo los visitantes interactúan con nuestro sitio.
                  </p>
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-900 font-semibold hover:underline"
                  >
                    Política de Privacidad de Google →
                  </a>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-2">Google Ads</h3>
                  <p className="text-sm mb-2">
                    Servicio de publicidad que nos permite mostrar anuncios relevantes a los usuarios.
                  </p>
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-900 font-semibold hover:underline"
                  >
                    Política de Publicidad de Google →
                  </a>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-2">Meta (Facebook/Instagram)</h3>
                  <p className="text-sm mb-2">
                    Píxel de seguimiento para medir la efectividad de nuestras campañas publicitarias.
                  </p>
                  <a
                    href="https://www.facebook.com/privacy/policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-900 font-semibold hover:underline"
                  >
                    Política de Privacidad de Meta →
                  </a>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Base Legal</h2>
              <p>
                El tratamiento de datos mediante cookies se basa en tu consentimiento, que puedes otorgar o rechazar al acceder al sitio web mediante el banner de cookies. Las cookies técnicas no requieren consentimiento por ser estrictamente necesarias para el funcionamiento del sitio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. ¿Cómo gestionar las cookies?</h2>
              <p className="mb-4">
                Puedes gestionar tus preferencias de cookies de las siguientes maneras:
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">5.1. Panel de Configuración de Cookies</h3>
                  <p>
                    Al acceder por primera vez a nuestro sitio web, se mostrará un banner donde podrás aceptar, rechazar o configurar las cookies según tus preferencias.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 mb-2">5.2. Configuración del Navegador</h3>
                  <p className="mb-3">
                    Puedes configurar tu navegador para aceptar o rechazar cookies. A continuación, te indicamos cómo hacerlo en los navegadores más comunes:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Google Chrome:</strong>{' '}
                      <a
                        href="https://support.google.com/chrome/answer/95647"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-900 hover:underline"
                      >
                        Configurar cookies en Chrome
                      </a>
                    </li>
                    <li>
                      <strong>Mozilla Firefox:</strong>{' '}
                      <a
                        href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-900 hover:underline"
                      >
                        Configurar cookies en Firefox
                      </a>
                    </li>
                    <li>
                      <strong>Safari:</strong>{' '}
                      <a
                        href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-900 hover:underline"
                      >
                        Configurar cookies en Safari
                      </a>
                    </li>
                    <li>
                      <strong>Microsoft Edge:</strong>{' '}
                      <a
                        href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-900 hover:underline"
                      >
                        Configurar cookies en Edge
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 mb-2">5.3. Herramientas de Terceros</h3>
                  <p>
                    También puedes gestionar cookies de publicidad de terceros mediante:{' '}
                    <a
                      href="https://www.youronlinechoices.com/es/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-900 font-semibold hover:underline"
                    >
                      Your Online Choices
                    </a>
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 p-6 rounded-lg border border-amber-200 mt-6">
                <p className="text-sm text-amber-900">
                  <strong>Aviso:</strong> Si bloqueas o rechazas las cookies, es posible que algunas funcionalidades del sitio web no funcionen correctamente.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Duración de las Cookies</h2>
              <p className="mb-4">Las cookies pueden clasificarse según su duración en:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Cookies de sesión:</strong> Caducan cuando cierras el navegador. Se utilizan para funciones temporales.
                </li>
                <li>
                  <strong>Cookies persistentes:</strong> Permanecen en tu dispositivo durante un período determinado (máximo 24 meses) y se activan cada vez que visitas el sitio web.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Actualización de la Política</h2>
              <p>
                Revisamos y actualizamos esta Política de Cookies periódicamente para reflejar cambios en las cookies que utilizamos o por otros motivos operativos, legales o reglamentarios. Por favor, revisa esta política regularmente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Más Información</h2>
              <p className="mb-4">
                Para más información sobre cookies, puedes consultar:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <a
                    href="https://www.aepd.es/es/documento/guia-cookies.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-900 hover:underline"
                  >
                    Guía sobre el uso de cookies de la AEPD
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.allaboutcookies.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-900 hover:underline"
                  >
                    All About Cookies (en inglés)
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Contacto</h2>
              <p>
                Si tienes alguna pregunta sobre nuestra Política de Cookies, puedes contactarnos en:
              </p>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mt-4">
                <p><strong>Email:</strong> agenciaonlyfxns@gmail.com</p>
                <p><strong>Web:</strong> myonlyfxns.es</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
