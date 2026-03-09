import { Scale, ArrowLeft } from 'lucide-react';

interface LegalNoticeProps {
  onClose: () => void;
}

export default function LegalNotice({ onClose }: LegalNoticeProps) {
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
              <Scale className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Aviso Legal</h1>
          </div>

          <p className="text-slate-600 mb-8">Última actualización: Marzo 2026</p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Datos Identificativos</h2>
              <p className="mb-4">
                En cumplimiento con el deber de información dispuesto en la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos:
              </p>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 space-y-2">
                <p><strong>Denominación social:</strong> myonlyfxns</p>
                <p><strong>Nombre comercial:</strong> myonlyfxns Talent Management</p>
                <p><strong>Dominio:</strong> myonlyfxns.es</p>
                <p><strong>Email de contacto:</strong> agenciaonlyfxns@gmail.com</p>
                <p><strong>Ubicación:</strong> España</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Objeto</h2>
              <p>
                El presente Aviso Legal regula el uso y utilización del sitio web myonlyfxns.es, del cual es titular myonlyfxns. La navegación por el sitio web atribuye la condición de usuario del mismo e implica la aceptación plena y sin reservas de todas y cada una de las disposiciones incluidas en este Aviso Legal.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Servicios</h2>
              <p className="mb-4">
                A través de este sitio web, myonlyfxns facilita información sobre sus servicios de gestión profesional de creadoras de contenido en OnlyFans, que incluyen:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Estrategia de marketing y crecimiento</li>
                <li>Gestión de comunidad 24/7</li>
                <li>Análisis y optimización de resultados</li>
                <li>Protección legal y DMCA</li>
                <li>Asesoramiento en producción de contenido</li>
                <li>Desarrollo de branding personal</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Condiciones de Uso</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">4.1. Uso Autorizado</h3>
                  <p>
                    El usuario se compromete a utilizar el sitio web, sus contenidos y servicios de conformidad con la ley, el presente Aviso Legal, los Términos y Condiciones, y las buenas costumbres.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">4.2. Usos Prohibidos</h3>
                  <p className="mb-2">Queda expresamente prohibido:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Realizar acciones que puedan dañar, inutilizar o sobrecargar el sitio web</li>
                    <li>Introducir virus, código malicioso o tecnologías dañinas</li>
                    <li>Intentar acceder a áreas restringidas del sitio web</li>
                    <li>Realizar ingeniería inversa del sitio</li>
                    <li>Copiar, reproducir o distribuir los contenidos sin autorización</li>
                    <li>Utilizar el sitio con fines ilegales o contrarios a la moral</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Propiedad Intelectual e Industrial</h2>
              <p className="mb-4">
                Todos los contenidos del sitio web, incluyendo textos, fotografías, gráficos, imágenes, iconos, tecnología, software, links y demás contenidos audiovisuales o sonoros, así como su diseño gráfico y códigos fuente, son propiedad exclusiva de myonlyfxns o de terceros, sin que puedan entenderse cedidos al usuario ninguno de los derechos de explotación reconocidos por la normativa vigente en materia de propiedad intelectual e industrial.
              </p>
              <p className="mb-4">
                Las marcas, nombres comerciales o signos distintivos son titularidad de myonlyfxns o terceros, sin que pueda entenderse que el acceso al sitio web atribuya ningún derecho sobre las mencionadas marcas.
              </p>
              <p>
                Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra actividad que pueda realizarse con los contenidos sin autorización previa y por escrito de myonlyfxns.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Responsabilidad y Garantías</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">6.1. Contenidos</h3>
                  <p>
                    myonlyfxns no garantiza la inexistencia de errores en el acceso al sitio web o en su contenido, ni que éste se encuentre actualizado, aunque realizará sus mejores esfuerzos para evitarlos, subsanarlos o actualizarlos.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">6.2. Disponibilidad</h3>
                  <p>
                    myonlyfxns no se hace responsable de las interrupciones o mal funcionamiento del sitio web causados por fuerza mayor, caso fortuito, o por causas ajenas a su control.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">6.3. Enlaces Externos</h3>
                  <p>
                    El sitio web puede contener enlaces a sitios web de terceros. myonlyfxns no asume responsabilidad alguna por el contenido de dichos sitios, ni garantiza su disponibilidad técnica, calidad, fiabilidad o exactitud.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">6.4. Virus y Seguridad</h3>
                  <p>
                    myonlyfxns no se hace responsable de los daños causados por virus informáticos o elementos lesivos en los sistemas informáticos de los usuarios, aunque realiza sus mejores esfuerzos para mantener el sitio libre de elementos dañinos.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Protección de Datos</h2>
              <p>
                myonlyfxns se compromete a cumplir con la legislación vigente en materia de protección de datos personales, en particular el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
              </p>
              <p className="mt-4">
                Para más información sobre el tratamiento de datos personales, consulta nuestra{' '}
                <span className="font-semibold text-slate-900">Política de Privacidad</span>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Cookies</h2>
              <p>
                Este sitio web utiliza cookies propias y de terceros. Para más información sobre las cookies utilizadas y cómo gestionar tus preferencias, consulta nuestra{' '}
                <span className="font-semibold text-slate-900">Política de Cookies</span>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Exclusión de Garantías</h2>
              <p className="mb-4">
                myonlyfxns excluye, con toda la extensión permitida por el ordenamiento jurídico, cualquier responsabilidad por los daños y perjuicios de toda naturaleza derivados de:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>La imposibilidad de acceso al sitio web o falta de veracidad, exactitud o actualización de los contenidos</li>
                <li>La presencia de virus o elementos lesivos en los contenidos</li>
                <li>El uso ilícito, negligente, fraudulento o contrario al presente Aviso Legal</li>
                <li>La falta de disponibilidad, mantenimiento y funcionamiento del sitio web</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Modificaciones</h2>
              <p>
                myonlyfxns se reserva el derecho a modificar el presente Aviso Legal en cualquier momento. Los usuarios deben revisar periódicamente este documento para estar informados de cualquier cambio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Enlaces a Este Sitio Web</h2>
              <p>
                Los usuarios que deseen establecer un enlace desde su propio sitio web al sitio web de myonlyfxns deberán cumplir las siguientes condiciones:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>El enlace únicamente permitirá el acceso a la página principal del sitio web</li>
                <li>No se creará un frame sobre las páginas del sitio web</li>
                <li>No se realizarán manifestaciones o indicaciones falsas, inexactas o incorrectas</li>
                <li>No se declarará ni dará a entender que myonlyfxns ha autorizado el enlace</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Legislación Aplicable y Jurisdicción</h2>
              <p>
                El presente Aviso Legal se rige en todos y cada uno de sus extremos por la legislación española. Para la resolución de cualquier controversia relacionada con el uso de este sitio web, las partes se someten expresamente a los Juzgados y Tribunales de España.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Contacto</h2>
              <p>
                Para cualquier cuestión relacionada con este Aviso Legal, puedes contactar con nosotros:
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
