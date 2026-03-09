import { Shield, ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onClose: () => void;
}

export default function PrivacyPolicy({ onClose }: PrivacyPolicyProps) {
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
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Política de Privacidad</h1>
          </div>

          <p className="text-slate-600 mb-8">Última actualización: Marzo 2026</p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Información General</h2>
              <p className="mb-4">
                En cumplimiento con el Reglamento General de Protección de Datos (RGPD) UE 2016/679 y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), informamos sobre el tratamiento de datos personales recogidos a través de myonlyfxns.es
              </p>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Responsable del Tratamiento:</h3>
                <p><strong>Denominación:</strong> myonlyfxns</p>
                <p><strong>Email:</strong> agenciaonlyfxns@gmail.com</p>
                <p><strong>Ubicación:</strong> España</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Datos que Recopilamos</h2>
              <p className="mb-4">Recopilamos los siguientes datos personales cuando utilizas nuestros servicios:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Datos de identificación:</strong> Nombre completo, edad</li>
                <li><strong>Datos de contacto:</strong> Email, teléfono (opcional)</li>
                <li><strong>Datos de redes sociales:</strong> Usuario de Instagram u otras redes (opcional)</li>
                <li><strong>Datos profesionales:</strong> Experiencia en OnlyFans</li>
                <li><strong>Otros datos:</strong> Mensaje adicional que nos proporciones</li>
                <li><strong>Datos técnicos:</strong> Dirección IP, tipo de navegador, datos de navegación (cookies)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Finalidad del Tratamiento</h2>
              <p className="mb-4">Tratamos tus datos personales para las siguientes finalidades:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Gestionar tu solicitud de información y contacto</li>
                <li>Evaluar tu perfil para posible colaboración con nuestra agencia</li>
                <li>Comunicarnos contigo sobre nuestros servicios</li>
                <li>Cumplir con obligaciones legales</li>
                <li>Mejorar nuestros servicios mediante análisis estadístico</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Base Legal</h2>
              <p className="mb-4">El tratamiento de tus datos se basa en:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Consentimiento:</strong> Al enviar el formulario de contacto</li>
                <li><strong>Interés legítimo:</strong> Para gestión comercial y mejora de servicios</li>
                <li><strong>Cumplimiento legal:</strong> Obligaciones fiscales y mercantiles</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Conservación de Datos</h2>
              <p>
                Conservaremos tus datos personales mientras sea necesario para las finalidades descritas o durante el tiempo requerido por las obligaciones legales. Los datos de formularios de contacto se conservarán durante 2 años salvo que solicites su eliminación.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Destinatarios de Datos</h2>
              <p className="mb-4">
                Tus datos personales no serán cedidos a terceros, excepto:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Por obligación legal (administraciones públicas, tribunales)</li>
                <li>Proveedores de servicios tecnológicos necesarios (hosting, email) bajo acuerdos de confidencialidad</li>
              </ul>
              <p className="mt-4">
                No realizamos transferencias internacionales de datos fuera del Espacio Económico Europeo.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Tus Derechos</h2>
              <p className="mb-4">Como titular de los datos, tienes derecho a:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Acceso:</strong> Conocer qué datos tenemos sobre ti</li>
                <li><strong>Rectificación:</strong> Corregir datos inexactos o incompletos</li>
                <li><strong>Supresión:</strong> Solicitar la eliminación de tus datos</li>
                <li><strong>Oposición:</strong> Oponerte al tratamiento de tus datos</li>
                <li><strong>Limitación:</strong> Solicitar la limitación del tratamiento</li>
                <li><strong>Portabilidad:</strong> Recibir tus datos en formato estructurado</li>
                <li><strong>Revocación del consentimiento:</strong> En cualquier momento</li>
              </ul>
              <p className="mt-4">
                Para ejercer estos derechos, contacta con nosotros en:{' '}
                <a href="mailto:agenciaonlyfxns@gmail.com" className="text-slate-900 font-semibold hover:underline">
                  agenciaonlyfxns@gmail.com
                </a>
              </p>
              <p className="mt-4">
                También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD):{' '}
                <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-slate-900 font-semibold hover:underline">
                  www.aepd.es
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Seguridad de los Datos</h2>
              <p>
                Hemos implementado medidas técnicas y organizativas apropiadas para proteger tus datos personales contra acceso no autorizado, pérdida, destrucción o alteración. Utilizamos protocolos de seguridad SSL/TLS y sistemas de almacenamiento seguros.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Menores de Edad</h2>
              <p>
                Nuestros servicios están dirigidos exclusivamente a mayores de 18 años. No recopilamos intencionadamente datos de menores de edad. Si detectamos que hemos recopilado datos de un menor, procederemos a su eliminación inmediata.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Modificaciones</h2>
              <p>
                Nos reservamos el derecho a modificar esta Política de Privacidad para adaptarla a cambios legislativos o en nuestros servicios. Te notificaremos cualquier cambio significativo mediante aviso en nuestra web.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Contacto</h2>
              <p>
                Para cualquier consulta sobre esta Política de Privacidad o el tratamiento de tus datos personales, puedes contactarnos en:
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
