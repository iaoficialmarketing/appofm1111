import { FileText, ArrowLeft } from 'lucide-react';

interface TermsConditionsProps {
  onClose: () => void;
}

export default function TermsConditions({ onClose }: TermsConditionsProps) {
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
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Términos y Condiciones</h1>
          </div>

          <p className="text-slate-600 mb-8">Última actualización: Marzo 2026</p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Aceptación de los Términos</h2>
              <p>
                Al acceder y utilizar myonlyfxns.es (en adelante, "el Sitio Web"), aceptas cumplir y estar sujeto a los presentes Términos y Condiciones. Si no estás de acuerdo con alguna parte de estos términos, no debes utilizar nuestros servicios.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Objeto y Servicios</h2>
              <p className="mb-4">
                myonlyfxns es una agencia profesional especializada en gestión integral de creadoras de contenido en la plataforma OnlyFans. Nuestros servicios incluyen:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Estrategia de marketing y posicionamiento</li>
                <li>Gestión de comunidad y chatters profesionales 24/7</li>
                <li>Análisis y optimización de resultados</li>
                <li>Asesoramiento en creación de contenido</li>
                <li>Protección legal y gestión DMCA</li>
                <li>Branding personal</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Requisitos de Elegibilidad</h2>
              <p className="mb-4">Para utilizar nuestros servicios, debes cumplir los siguientes requisitos:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Ser mayor de 18 años</li>
                <li>Tener capacidad legal para contratar</li>
                <li>Ser creadora de contenido o tener intención de serlo en OnlyFans</li>
                <li>Cumplir con las políticas y términos de servicio de OnlyFans</li>
                <li>Residir en un país donde los servicios de gestión de OnlyFans sean legales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Proceso de Contratación</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">4.1. Solicitud Inicial</h3>
                  <p>
                    El proceso comienza con el envío del formulario de contacto. Esta solicitud no constituye un compromiso contractual por ninguna de las partes.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">4.2. Evaluación</h3>
                  <p>
                    Nos reservamos el derecho a evaluar cada solicitud y decidir si aceptamos o no la colaboración, sin obligación de justificar nuestra decisión.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">4.3. Contrato de Servicios</h3>
                  <p>
                    Si ambas partes acuerdan colaborar, se firmará un contrato específico de servicios que regulará la relación comercial, comisiones, duración, y demás condiciones particulares.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Obligaciones de la Creadora</h2>
              <p className="mb-4">La creadora se compromete a:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Proporcionar información veraz y actualizada</li>
                <li>Crear contenido original que no infrinja derechos de terceros</li>
                <li>Cumplir con las políticas de OnlyFans</li>
                <li>Colaborar activamente en la estrategia acordada</li>
                <li>Mantener la confidencialidad sobre métodos y estrategias de la agencia</li>
                <li>Notificar cualquier problema o cambio relevante</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Obligaciones de la Agencia</h2>
              <p className="mb-4">myonlyfxns se compromete a:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Proporcionar servicios profesionales de gestión</li>
                <li>Proteger la confidencialidad y privacidad de la creadora</li>
                <li>Actuar con diligencia y buena fe</li>
                <li>Proporcionar reportes periódicos de resultados</li>
                <li>Cumplir con las obligaciones fiscales correspondientes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Comisiones y Pagos</h2>
              <p className="mb-4">
                La estructura de comisiones y condiciones de pago se establecerán en el contrato específico de servicios. Generalmente:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Las comisiones se calculan como porcentaje de los ingresos netos</li>
                <li>Los pagos se realizan según calendario acordado</li>
                <li>Todos los impuestos aplicables son responsabilidad de cada parte</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Propiedad Intelectual</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">8.1. Contenido de la Creadora</h3>
                  <p>
                    Todo el contenido creado por la creadora (fotos, vídeos, textos) permanece como propiedad exclusiva de la creadora. La agencia solo tiene licencia para su gestión y promoción durante la vigencia del contrato.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">8.2. Materiales de la Agencia</h3>
                  <p>
                    Estrategias, métodos, plantillas y demás materiales proporcionados por la agencia son propiedad exclusiva de myonlyfxns y no pueden ser compartidos o utilizados sin autorización.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Confidencialidad</h2>
              <p className="mb-4">
                Ambas partes se comprometen a mantener estricta confidencialidad sobre:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Información personal y profesional</li>
                <li>Datos financieros</li>
                <li>Estrategias y métodos de trabajo</li>
                <li>Cualquier información sensible compartida</li>
              </ul>
              <p className="mt-4">
                Esta obligación permanece vigente incluso después de finalizar la relación contractual.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Duración y Terminación</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">10.1. Duración</h3>
                  <p>
                    La duración del contrato de servicios se especificará en el acuerdo particular entre las partes.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">10.2. Terminación Ordinaria</h3>
                  <p>
                    Cualquiera de las partes puede rescindir el contrato siguiendo el procedimiento y período de preaviso establecido en el contrato específico.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">10.3. Terminación Extraordinaria</h3>
                  <p>
                    Cualquiera de las partes puede rescindir inmediatamente el contrato en caso de incumplimiento grave de las obligaciones por la otra parte.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Limitación de Responsabilidad</h2>
              <p className="mb-4">
                myonlyfxns no garantiza resultados específicos ni ingresos mínimos. Los resultados dependen de múltiples factores, incluyendo:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Calidad y frecuencia del contenido</li>
                <li>Dedicación y colaboración de la creadora</li>
                <li>Condiciones del mercado</li>
                <li>Políticas y cambios de la plataforma OnlyFans</li>
              </ul>
              <p className="mt-4">
                No somos responsables de pérdidas derivadas de cambios en las políticas de OnlyFans, problemas técnicos de la plataforma, o acciones de terceros fuera de nuestro control.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Uso del Sitio Web</h2>
              <p className="mb-4">Al utilizar este sitio web, te comprometes a:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>No utilizar el sitio para fines ilegales</li>
                <li>No intentar acceder a áreas restringidas</li>
                <li>No transmitir virus o código malicioso</li>
                <li>No recopilar datos de otros usuarios</li>
                <li>No realizar ingeniería inversa del sitio</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Protección de Datos</h2>
              <p>
                El tratamiento de datos personales se rige por nuestra{' '}
                <span className="font-semibold text-slate-900">Política de Privacidad</span>, que forma parte integral de estos Términos y Condiciones.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">14. Modificaciones</h2>
              <p>
                Nos reservamos el derecho a modificar estos Términos y Condiciones en cualquier momento. Los cambios entrarán en vigor tras su publicación en el sitio web. El uso continuado del sitio tras las modificaciones implica la aceptación de los nuevos términos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">15. Legislación Aplicable y Jurisdicción</h2>
              <p className="mb-4">
                Estos Términos y Condiciones se rigen por la legislación española. Para la resolución de cualquier controversia, las partes se someten a los juzgados y tribunales de España, renunciando expresamente a cualquier otro fuero que pudiera corresponderles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">16. Contacto</h2>
              <p>
                Para cualquier consulta sobre estos Términos y Condiciones, puedes contactarnos en:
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
