import type { Metadata } from "next";
import { SITE_NAME, OG_TYPE_ARTICLE, OG_LOCALE, TWITTER_CARD, OG_IMAGES, TWITTER_IMAGES } from "../../seo-defaults";
import DetailPageHeader from "@/components/DetailPageHeader";

type Locale = "en" | "es";

const SLUG = "refundable-tax-credits-2026";

const content: Record<Locale, {
  title: string;
  description: string;
  tag: string;
  readTime: string;
  notice: string;
  dateLine: string;
  toolsLabel: string;
}> = {
  en: {
    title: "Who may receive the refundable part of their 2026 tax credits?",
    description: "What changed in 2026 for the EITC, ACTC, AOTC and adoption credits, who may receive the refundable part, and how to review your case before you file.",
    tag: "Taxes",
    readTime: "8 min read",
    notice: "This article is for information only. It is not tax or immigration advice.",
    dateLine: "Published: December 25, 2026 · Last updated: December 25, 2026",
    toolsLabel: "Tools",
  },
  es: {
    title: "¿Quién podría recibir la parte reembolsable de sus créditos en 2026?",
    description: "Qué cambió en 2026 para los créditos EITC, ACTC, AOTC y de adopción, quién podría recibir la parte reembolsable y cómo revisar tu caso antes de declarar.",
    tag: "Taxes",
    readTime: "8 min lectura",
    notice: "Este artículo es solo informativo. No es asesoría fiscal ni migratoria.",
    dateLine: "Publicado: 25 de diciembre de 2026 · Última actualización: 25 de diciembre de 2026",
    toolsLabel: "Herramientas",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  const t = content[isEs ? "es" : "en"];
  const baseUrl = "https://scoremotive.com";
  const url = `${baseUrl}/${locale}/blog/${SLUG}`;

  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: url,
      languages: {
        en: `${baseUrl}/en/blog/${SLUG}`,
        es: `${baseUrl}/es/blog/${SLUG}`,
        "x-default": `${baseUrl}/en/blog/${SLUG}`,
      },
    },
    openGraph: {
      title: t.title,
      description: t.description,
      url,
      siteName: SITE_NAME,
      type: OG_TYPE_ARTICLE,
      locale: OG_LOCALE[isEs ? "es" : "en"],
      images: OG_IMAGES,
    },
    twitter: {
      card: TWITTER_CARD,
      title: t.title,
      description: t.description,
      images: TWITTER_IMAGES,
    },
  };
}

export default async function RefundableCredits2026Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEs = locale === "es";
  const otherLocale: Locale = isEs ? "en" : "es";
  const t = content[isEs ? "es" : "en"];
  const baseUrl = "https://scoremotive.com";
  const url = `${baseUrl}/${locale}/blog/${SLUG}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t.title,
    description: t.description,
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    inLanguage: locale,
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <main className="min-h-screen bg-[#080b12] text-[#f0f2f7] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Header */}
      <DetailPageHeader
        backHref={`/${locale}/blog`}
        backLabel="← Blog"
        otherLocaleHref={`/${otherLocale}/blog/${SLUG}`}
        isEs={isEs}
      />

      <article className="max-w-3xl mx-auto px-6 py-16">

        {/* Meta */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] font-medium uppercase tracking-[1px] px-2.5 py-1 rounded-full bg-[rgba(245,158,11,0.1)] text-[#f59e0b]">
              {t.tag}
            </span>
            <span className="text-[11px] text-[#8892a4]">{isEs ? "25 de diciembre de 2026" : "December 25, 2026"} · {t.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-[-1px] leading-tight mb-4">
            {t.title}
          </h1>
          <p className="text-sm italic text-[#8892a4] mb-1">{t.notice}</p>
          <p className="text-sm italic text-[#8892a4]">{t.dateLine}</p>
        </div>

        <div className="h-px bg-white/[0.07] mb-10" />

        <div className="text-[#c8d0dc] leading-relaxed">

          {isEs ? (
            <>
              <p className="mb-3">Desde el año fiscal 2026, cuatro créditos federales piden un requisito más para pagarte la parte reembolsable: tu ciudadanía o tu estatus migratorio. Aquí te explicamos qué cambió, qué hay que cumplir y cómo revisar tu caso antes de declarar en 2027.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Qué es la parte reembolsable</h2>
              <p className="mb-3">Un crédito tributario baja el impuesto que debes. Algunos tienen además una parte <strong className="text-[#f0f2f7]">reembolsable</strong>: si el crédito es mayor que tu impuesto, la diferencia podría llegarte como reembolso.</p>
              <p className="mb-3">Ejemplo: debes $600 de impuesto y tienes $1,000 en créditos reembolsables. Los primeros $600 cubren tu impuesto. Los otros $400 son la parte reembolsada, y ahí es donde aplica la nueva regla.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Qué cambió en 2026</h2>
              <p className="mb-3">El 23 de diciembre de 2026 se publicó una <a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">regla final del Tesoro y el IRS</a>. Aplica a los años fiscales que terminan ese día o después, así que incluye 2026. Afecta a estos créditos:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>Crédito por ingreso del trabajo (EITC)</li><li>Crédito tributario adicional por hijos (ACTC)</li><li>Crédito de Oportunidad Americana para estudios (AOTC)</li><li>Crédito de adopción</li></ul>
              <p className="mb-3">Hay otro cambio: los <a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">créditos de educación</a> ahora piden un número de Seguro Social válido para trabajar.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]"><a href="https://scoremotive.com/creditos-2026.html" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Revisa tu caso con nuestra guía gratuita</a></strong></p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Quién podría recibir la parte reembolsada</h2>
              <p className="mb-3">El día que pides el crédito por primera vez, normalmente cuando presentas la declaración, debes estar en uno de estos grupos:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>Ciudadano de EE. UU.</li><li>Nacional de EE. UU.</li><li>«Qualified alien», una lista que fija <a href="https://www.law.cornell.edu/uscode/text/8/1641" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">la ley</a>. Incluye, entre otros, a residentes permanentes, personas con asilo concedido, refugiados, personas con parole de al menos un año, y entrantes cubanos o haitianos. También a personas con «withholding of removal», a algunas víctimas de violencia familiar, y a personas con visa T o con una solicitud pendiente que cumpla ciertas condiciones.</li></ul>
              <p className="mb-3">Tener DACA, TPS, asilo pendiente o solo un permiso de trabajo no aparece por sí solo en esa lista. Algunas personas podrían entrar por otra categoría, así que conviene revisar cada caso.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]">Una excepción importante:</strong> algunas personas de Cuba o Haití podrían contar como <a href="https://www.ssa.gov/OP_Home/comp2/F096-422.html" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">entrantes cubanos o haitianos</a>. Por ejemplo, <a href="https://www.uscis.gov/save/resources/information-for-save-users-cuban-haitian-entrants" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">quienes recibieron parole</a>, aunque fuera por menos de un año, y quienes tienen asilo pendiente o están en proceso de deportación sin una orden final.</p>
              <p className="mb-3">Ten en cuenta estos puntos:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">Parejas que declaran juntas:</strong> basta con que uno de los dos cumpla.</li><li><strong className="text-[#f0f2f7]">Declaración bajo juramento:</strong> la exige la <a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">regla final</a>. Para eso hay un formulario nuevo, el <a href="https://www.irs.gov/pub/irs-dft/f1040s3a--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Schedule 3-A</a>, que todavía está en borrador. Dar información falsa a propósito puede ser un delito grave.</li><li><strong className="text-[#f0f2f7]">El momento importa:</strong> si pides el crédito sin cumplir y tu estatus cambia después, corregir la declaración no recupera esa parte.</li><li><strong className="text-[#f0f2f7]">No se pierde todo:</strong> aunque no cumplas, el crédito todavía puede bajar tu impuesto si reúnes sus demás requisitos.</li></ul>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Qué más pide cada crédito</h2>
              <p className="mb-3">Además del estatus, cada crédito tiene sus propias reglas. Estas son las principales, no todas:</p>
              <div className="overflow-x-auto my-4"><table className="w-full text-sm border-collapse"><thead><tr><th className="text-left font-bold text-[#f0f2f7] border-b border-white/[0.15] px-3 py-2 align-bottom">Crédito</th><th className="text-left font-bold text-[#f0f2f7] border-b border-white/[0.15] px-3 py-2 align-bottom">Requisitos principales en 2026</th><th className="text-left font-bold text-[#f0f2f7] border-b border-white/[0.15] px-3 py-2 align-bottom">Parte reembolsable</th></tr></thead><tbody><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/publications/p596" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">EITC</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Seguro Social válido (el ITIN no sirve), ingreso del trabajo, ingreso de inversión de $12,200 o menos y estar por debajo del límite de ingreso. En general, ser ciudadano o residente para impuestos todo el año. Sin hijos: tener de 25 a 64 años</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Todo el crédito</td></tr><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/pub/irs-dft/i1040s8--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">ACTC</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Hijo menor de 17 años con Seguro Social válido, Seguro Social de al menos uno de los padres que declaran, e ingreso del trabajo mayor de $2,500 (hay otro cálculo con 3 o más hijos o si vives en Puerto Rico)</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Hasta $1,700 por hijo</td></tr><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">AOTC</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Seguro Social válido tuyo (si declaran juntos, basta el de uno) y del estudiante si es tu dependiente, primeros cuatro años de estudios superiores, y al menos medio tiempo en un programa con título o credencial</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Hasta $1,000 por estudiante</td></tr><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/instructions/i8839" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Adopción</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Menor de 18 años o persona que no puede cuidarse, y su número de identificación</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Hasta $5,120 por hijo</td></tr></tbody></table></div>
              <p className="mb-3">Los montos que se muestran son máximos. Lo que corresponda depende de tu ingreso, tu familia y tu impuesto.</p>
              <h3 className="text-lg font-bold text-[#f0f2f7] mt-6 mb-2">¿Tienes menos de 24 años y pides el AOTC?</h3>
              <p className="mb-3">Hay una regla que <strong className="text-[#f0f2f7]">no es nueva</strong>, pero sorprende a muchos estudiantes. Mira a la persona que reclama el crédito. La parte reembolsable no se da si esa persona no declara en conjunto, vive al menos uno de sus padres y está en uno de estos casos:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>Tiene menos de 18 años.</li><li>Tiene 18 años y lo que ganó trabajando no fue mayor que la mitad de su sustento.</li><li>Tiene de 19 a 23 años, estudió a tiempo completo y lo que ganó trabajando no fue mayor que la mitad de su sustento.</li></ul>
              <p className="mb-3">En esos casos, el crédito solo puede bajar el impuesto. Si tu mamá o tu papá te reclama como dependiente, el crédito lo pide esa persona, y la regla se aplica a su edad, no a la tuya. Está en la ley (<a href="https://www.law.cornell.edu/uscode/text/26/25A" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">§25A</a> y <a href="https://www.law.cornell.edu/uscode/text/26/1" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">§1(g)</a>) y en el <a href="https://www.irs.gov/pub/irs-pdf/f8863.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Form 8863 de 2026</a>.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Tres ejemplos</h2>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">Pareja con estatus distinto.</strong> Declaran juntos. Una persona es residente permanente y la otra no tiene estatus. El requisito de estatus podría cumplirse, porque basta con uno. Pero el EITC pide Seguro Social válido a los dos.</li><li><strong className="text-[#f0f2f7]">Madre con DACA y un hijo ciudadano.</strong> Su crédito por hijos todavía puede bajar su impuesto. La parte reembolsada podría no pagarse, aunque el hijo sea ciudadano, porque la regla mira a quien declara.</li><li><strong className="text-[#f0f2f7]">Estudiante de 20 años a quien sus padres mantienen en su mayor parte.</strong> Nadie lo reclama y estudia a tiempo completo. Si lo que ganó no fue mayor que la mitad de su sustento, el AOTC solo podría bajar su impuesto.</li></ul>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Qué hacer antes de declarar</h2>
              <ol className="list-decimal pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">Reúne tus documentos:</strong> tarjetas de Seguro Social, W-2 y 1099, Form 1098-T y recibos de estudios, comprobantes o documentos que muestren que tus hijos viven contigo, y papeles de adopción si aplica.</li><li><strong className="text-[#f0f2f7]">Ten a mano tu documento migratorio</strong> y confirma que tu estatus siga vigente el día que pides el crédito. Si tienes la green card de 10 años y se venció, normalmente sigues siendo residente, aunque <a href="https://www.uscis.gov/green-card/after-we-grant-your-green-card/replace-your-green-card" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">debes renovarla</a>. Con la de 2 años es distinto: si no pides a tiempo que te quiten las condiciones, <a href="https://www.uscis.gov/green-card/after-we-grant-your-green-card/conditional-permanent-residence" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">puedes perder el estatus</a>.</li><li><strong className="text-[#f0f2f7]">Si esperas un cambio de estatus, pregunta antes de presentar.</strong> Lo que cuenta es tu estatus el día que pides el crédito por primera vez. Una <a href="https://www.irs.gov/filing/get-an-extension-to-file-your-tax-return" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">extensión</a> puede darte más tiempo para presentar, normalmente hasta el 15 de octubre de 2027, pero no para pagar lo que debas.</li><li><strong className="text-[#f0f2f7]">No cuentes con ese dinero todavía.</strong> Revisa también la retención de tu sueldo (Form W-4).</li><li><strong className="text-[#f0f2f7]">Habla con un preparador calificado</strong> si tu familia tiene estatus distintos, si estás casado y declaras por separado, o si otra persona podría reclamar a tus hijos. Para dudas migratorias, consulta a un abogado de inmigración.</li></ol>
              <h3 className="text-lg font-bold text-[#f0f2f7] mt-6 mb-2">¿Cuándo podría ayudarte una extensión?</h3>
              <p className="mb-3">Si tu estatus está por aprobarse, presentar en abril podría hacerte perder la parte reembolsada. Una extensión puede ayudarte de tres maneras:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">Más tiempo para tu estatus.</strong> Si te lo conceden en agosto y presentas en septiembre, cuenta el estatus que tienes en septiembre.</li><li><strong className="text-[#f0f2f7]">Más tiempo para tu Seguro Social.</strong> El EITC, el ACTC y el AOTC piden un número emitido antes de la fecha límite de tu declaración, y ese plazo incluye la extensión.</li><li><strong className="text-[#f0f2f7]">Evitas pedir el crédito antes de tiempo.</strong> Si lo pides sin cumplir, una corrección posterior no recupera esa parte.</li></ul>
              <p className="mb-3">También tiene límites:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>No te da más tiempo para pagar. Si debes impuesto, vence el 15 de abril de 2027.</li><li>Tener la solicitud pendiente normalmente no basta: el estatus debe estar concedido cuando presentas.</li><li>Cualquier otro reembolso, como el de las retenciones de tu sueldo, también tendrá que esperar.</li><li>No garantiza el reembolso. Debes cumplir los demás requisitos del crédito.</li></ul>
              <p className="mb-3">Pide la extensión antes de la fecha límite del 15 de abril de 2027 y pregunta a tu abogado de inmigración cuánto podría tardar tu caso.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]">Hay otra opción:</strong> presentar en abril sin pedir esos créditos y pedirlos en una enmienda cuando tengas el estatus. La <a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">regla</a> incluye un ejemplo donde eso funciona. Así no se retrasa el reembolso de las retenciones, pero son dos declaraciones y cualquier error lo complica. Ojo: algunos créditos también piden que tu Seguro Social se haya emitido antes de la fecha límite de tu declaración. Una enmienda no cambia ese plazo. Además, no pidas en abril ninguna parte de ese crédito, ni siquiera la que solo baja tu impuesto: un mismo crédito no se puede pedir por partes en fechas distintas. Por eso podrías tener que pagar más impuesto en abril. La enmienda <a href="https://www.irs.gov/filing/time-you-can-claim-a-credit-or-refund" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">también tiene un plazo</a>: en general, 3 años desde que presentaste la declaración o 2 años desde que pagaste el impuesto, lo que sea más tarde.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]">Ejemplo:</strong> una persona presenta en abril sin pedir el EITC. En diciembre le conceden la residencia y recibe su primer Seguro Social. Aunque corrija la declaración, <a href="https://www.irs.gov/publications/p596" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">no podría recibir el EITC de ese año</a>: ya cumple con el estatus, pero el número llegó después de la fecha límite (15 de abril de 2027, o 15 de octubre de 2027 con extensión). Si ya tenía un Seguro Social válido desde antes, ese problema no existiría.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Revisa tu caso</h2>
              <p className="mb-3">Nuestra guía te hace preguntas sencillas y te muestra qué créditos conviene revisar y por qué. No calcula cuánto recibirías, no decide si calificas, no pide tu nombre ni tu Seguro Social y no guarda lo que escribes.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]"><a href="https://scoremotive.com/creditos-2026.html" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Revisa tu caso con nuestra guía gratuita</a></strong></p>
              <p className="mb-3">También te puede interesar: <a href="https://scoremotive.com/es/blog/tax-lien-credit-score" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">¿Los Tax Liens Todavía Afectan tu Puntaje de Crédito? Qué Cambió en 2018</a></p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Fuentes oficiales</h2>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Regla final, T.D. 10064 (Federal Register, 23 de diciembre de 2026)</a></li><li><a href="https://www.law.cornell.edu/uscode/text/8/1641" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Quién es «qualified alien»: 8 U.S.C. §1641</a></li><li><a href="https://www.irs.gov/pub/irs-dft/f1040s3a--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Schedule 3-A de 2026 (formulario en borrador)</a></li><li><a href="https://www.irs.gov/publications/p596" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Publicación 596 de 2026: EITC</a></li><li><a href="https://www.irs.gov/pub/irs-dft/i1040s8--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Instrucciones del Schedule 8812 de 2026: ACTC (instrucciones en borrador)</a></li><li><a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Créditos de educación, IRS</a></li><li><a href="https://www.irs.gov/pub/irs-pdf/f8863.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Form 8863 de 2026</a></li><li><a href="https://www.law.cornell.edu/uscode/text/26/25A" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Ley: §25A</a> y <a href="https://www.law.cornell.edu/uscode/text/26/1" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">§1(g)</a></li><li><a href="https://www.irs.gov/instructions/i8839" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Instrucciones del Form 8839 de 2026: adopción</a></li></ul>
              <p className="mb-3">Al 25 de diciembre de 2026, el formulario Schedule 3-A sigue en borrador. Los formularios Schedule 8812 y Form 8863 de 2026 ya están publicados, pero sus instrucciones siguen en borrador. Algunos detalles pueden cambiar.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Aviso importante</h2>
              <p className="mb-3">Este artículo es información general. No es asesoría fiscal, legal ni migratoria, no decide si calificas y no promete un reembolso. Las reglas pueden cambiar. Revisa tu caso con un preparador de impuestos calificado y, para temas migratorios, con un abogado de inmigración. Este sitio no está afiliado al IRS ni cuenta con su aprobación.</p>
            </>
          ) : (
            <>
              <p className="mb-3">Starting with tax year 2026, four federal credits have one more requirement before the refundable part can be paid: your citizenship or immigration status. Here is what changed, what you need to meet, and how to review your case before you file in 2027.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">What the refundable part is</h2>
              <p className="mb-3">A tax credit lowers the tax you owe. Some credits also have a <strong className="text-[#f0f2f7]">refundable</strong> part: if the credit is larger than your tax, the difference could come to you as a refund.</p>
              <p className="mb-3">Example: you owe $600 in tax and have $1,000 in refundable credits. The first $600 covers your tax. The other $400 is the refunded part, and that is where the new rule applies.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">What changed for 2026</h2>
              <p className="mb-3">On December 23, 2026, the Treasury and the IRS published a <a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">final rule</a>. It applies to tax years that end on or after that day, so it covers 2026. It affects these credits:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>Earned Income Tax Credit (EITC)</li><li>Additional Child Tax Credit (ACTC)</li><li>American Opportunity Tax Credit (AOTC), for college costs</li><li>Adoption credit</li></ul>
              <p className="mb-3">There is another change: the <a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">education credits</a> now require a Social Security number that is valid for work.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]"><a href="https://scoremotive.com/creditos-2026.html" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Check your situation with our free guide</a></strong></p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Who may receive the refunded part</h2>
              <p className="mb-3">On the day you first claim the credit, normally when you file your return, you must be in one of these groups:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>U.S. citizen</li><li>U.S. national</li><li>“Qualified alien,” a list set by <a href="https://www.law.cornell.edu/uscode/text/8/1641" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">law</a>. It includes, among others, permanent residents, people granted asylum, refugees, people paroled for at least one year, and Cuban or Haitian entrants. It also includes people with withholding of removal, some victims of family violence, and people with a T visa or a pending application that meets certain conditions.</li></ul>
              <p className="mb-3">Having DACA, TPS, a pending asylum case or only a work permit is not on that list by itself. Some people may fit under another category, so each case is worth reviewing.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]">An important exception:</strong> some people from Cuba or Haiti may count as <a href="https://www.ssa.gov/OP_Home/comp2/F096-422.html" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Cuban or Haitian entrants</a>. For example, <a href="https://www.uscis.gov/save/resources/information-for-save-users-cuban-haitian-entrants" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">those who were paroled</a>, even for less than one year, and those who have a pending asylum case or are in removal proceedings without a final order.</p>
              <p className="mb-3">Keep these points in mind:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">Couples filing jointly:</strong> it is enough for one of the two to qualify.</li><li><strong className="text-[#f0f2f7]">Sworn statement:</strong> the <a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">final rule</a> requires it. There is a new form for this, <a href="https://www.irs.gov/pub/irs-dft/f1040s3a--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Schedule 3-A</a>, which is still a draft. Giving false information on purpose can be a serious crime.</li><li><strong className="text-[#f0f2f7]">Timing matters:</strong> if you claim the credit without qualifying and your status changes later, amending the return does not recover that part.</li><li><strong className="text-[#f0f2f7]">Not everything is lost:</strong> even if you do not qualify, the credit can still lower your tax if you meet its other requirements.</li></ul>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">What else each credit requires</h2>
              <p className="mb-3">Besides status, each credit has its own rules. These are the main ones, not all of them:</p>
              <div className="overflow-x-auto my-4"><table className="w-full text-sm border-collapse"><thead><tr><th className="text-left font-bold text-[#f0f2f7] border-b border-white/[0.15] px-3 py-2 align-bottom">Credit</th><th className="text-left font-bold text-[#f0f2f7] border-b border-white/[0.15] px-3 py-2 align-bottom">Main requirements for 2026</th><th className="text-left font-bold text-[#f0f2f7] border-b border-white/[0.15] px-3 py-2 align-bottom">Refundable part</th></tr></thead><tbody><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/publications/p596" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">EITC</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Valid Social Security number (an ITIN does not work), earned income, investment income of $12,200 or less, and income below the limit. In general, being a citizen or resident for tax all year. Without children: age 25 to 64</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">The whole credit</td></tr><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/pub/irs-dft/i1040s8--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">ACTC</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Child under 17 with a valid Social Security number, a Social Security number for at least one of the parents filing, and earned income above $2,500 (there is another calculation with 3 or more children or if you live in Puerto Rico)</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Up to $1,700 per child</td></tr><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">AOTC</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Valid Social Security number for you (if filing jointly, one spouse is enough) and for the student if your dependent, first four years of college, and at least half-time in a program leading to a degree or credential</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Up to $1,000 per student</td></tr><tr><td className="border-b border-white/[0.07] px-3 py-2 align-top"><a href="https://www.irs.gov/instructions/i8839" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Adoption</a></td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Child under 18, or a person who cannot care for themselves, and their identification number</td><td className="border-b border-white/[0.07] px-3 py-2 align-top">Up to $5,120 per child</td></tr></tbody></table></div>
              <p className="mb-3">The amounts shown are maximums. What applies depends on your income, your family and your tax.</p>
              <h3 className="text-lg font-bold text-[#f0f2f7] mt-6 mb-2">Are you under 24 and claiming the AOTC?</h3>
              <p className="mb-3">There is a rule that <strong className="text-[#f0f2f7]">is not new</strong>, but it surprises many students. It looks at the person who claims the credit. The refundable part is not allowed if that person does not file jointly, has at least one living parent, and is in one of these situations:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>Is under 18.</li><li>Is 18, and what they earned from work was not more than half of their support.</li><li>Is 19 to 23, studied full time, and what they earned from work was not more than half of their support.</li></ul>
              <p className="mb-3">In those cases, the credit can only lower the tax. If your mother or father claims you as a dependent, that person claims the credit, and the rule applies to their age, not yours. It is in the law (<a href="https://www.law.cornell.edu/uscode/text/26/25A" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">§25A</a> and <a href="https://www.law.cornell.edu/uscode/text/26/1" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">§1(g)</a>) and on the <a href="https://www.irs.gov/pub/irs-pdf/f8863.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">2026 Form 8863</a>.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Three examples</h2>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">A couple with different status.</strong> They file jointly. One is a permanent resident and the other has no status. The status requirement could be met, because one is enough. But the EITC requires a valid Social Security number for both.</li><li><strong className="text-[#f0f2f7]">A mother with DACA and a child who is a citizen.</strong> Her child credit can still lower her tax. The refunded part may not be paid, even though the child is a citizen, because the rule looks at the person filing.</li><li><strong className="text-[#f0f2f7]">A 20-year-old student supported mostly by their parents.</strong> No one claims them, and they study full time. If what they earned was not more than half of their support, the AOTC could only lower their tax.</li></ul>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">What to do before you file</h2>
              <ol className="list-decimal pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">Gather your documents:</strong> Social Security cards, W-2s and 1099s, Form 1098-T and school receipts, proof or documents showing that your children live with you, and adoption papers if they apply.</li><li><strong className="text-[#f0f2f7]">Have your immigration document at hand</strong> and confirm that your status is still in effect on the day you claim the credit. If you have a 10-year green card and it expired, you are normally still a resident, but <a href="https://www.uscis.gov/green-card/after-we-grant-your-green-card/replace-your-green-card" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">you must renew it</a>. The 2-year card is different: if you do not ask on time to remove the conditions, <a href="https://www.uscis.gov/green-card/after-we-grant-your-green-card/conditional-permanent-residence" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">you can lose your status</a>.</li><li><strong className="text-[#f0f2f7]">If you expect a change of status, ask before you file.</strong> What counts is your status on the day you first claim the credit. An <a href="https://www.irs.gov/filing/get-an-extension-to-file-your-tax-return" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">extension</a> can give you more time to file, usually until October 15, 2027, but not more time to pay what you owe.</li><li><strong className="text-[#f0f2f7]">Do not count on that money yet.</strong> Also review the withholding on your paycheck (Form W-4).</li><li><strong className="text-[#f0f2f7]">Talk to a qualified preparer</strong> if your family has different statuses, if you are married and file separately, or if someone else could claim your children. For immigration questions, consult an immigration attorney.</li></ol>
              <h3 className="text-lg font-bold text-[#f0f2f7] mt-6 mb-2">When could an extension help?</h3>
              <p className="mb-3">If your status is about to be approved, filing in April could cost you the refunded part. An extension can help in three ways:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><strong className="text-[#f0f2f7]">More time for your status.</strong> If it is granted in August and you file in September, the status you have in September is what counts.</li><li><strong className="text-[#f0f2f7]">More time for your Social Security number.</strong> The EITC, ACTC and AOTC require a number issued before the due date of your return, and that includes the extension.</li><li><strong className="text-[#f0f2f7]">You avoid claiming the credit too early.</strong> If you claim it without qualifying, amending later does not recover that part.</li></ul>
              <p className="mb-3">It also has limits:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li>It does not give you more time to pay. If you owe tax, it is due on April 15, 2027.</li><li>A pending application is usually not enough: the status must be granted when you file.</li><li>Any other refund, such as tax withheld from your paycheck, will also have to wait.</li><li>It does not guarantee the refund. You must meet the credit’s other requirements.</li></ul>
              <p className="mb-3">Request the extension before the April 15, 2027 deadline, and ask your immigration attorney how long your case might take.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]">There is another option:</strong> file in April without claiming those credits, and claim them on an amended return once you have the status. The <a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">rule</a> includes an example where this works. This way your withholding refund is not delayed, but it means two returns, and any mistake complicates it. Keep in mind: some credits also require your Social Security number to be issued before the due date of your return. An amended return does not change that deadline. Also, do not claim any part of that credit in April, not even the part that only lowers your tax: a single credit cannot be claimed in pieces at different times. You may therefore have to pay more tax in April. The amended return <a href="https://www.irs.gov/filing/time-you-can-claim-a-credit-or-refund" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">also has a deadline</a>: in general, 3 years from when you filed the return or 2 years from when you paid the tax, whichever is later.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]">Example:</strong> a person files in April without claiming the EITC. In December they are granted residency and receive their first Social Security number. Even if they amend the return, <a href="https://www.irs.gov/publications/p596" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">they could not receive the EITC for that year</a>: they now meet the status requirement, but the number came after the due date (April 15, 2027, or October 15, 2027 with an extension). If they already had a valid Social Security number, this would not be a problem.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Check your situation</h2>
              <p className="mb-3">Our guide asks simple questions and shows which credits are worth reviewing and why. It does not calculate how much you would get, does not decide whether you qualify, does not ask for your name or Social Security number, and does not save what you type. It opens in Spanish; use the “English” button at the top.</p>
              <p className="mb-3"><strong className="text-[#f0f2f7]"><a href="https://scoremotive.com/creditos-2026.html" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Check your situation with our free guide</a></strong></p>
              <p className="mb-3">You may also like: <a href="https://scoremotive.com/en/blog/tax-lien-credit-score" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Do Tax Liens Still Affect Your Credit Score? What Changed in 2018</a></p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Official sources</h2>
              <ul className="list-disc pl-6 space-y-2 mb-3"><li><a href="https://www.federalregister.gov/d/2026-26208" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Final rule, T.D. 10064 (Federal Register, December 23, 2026)</a></li><li><a href="https://www.law.cornell.edu/uscode/text/8/1641" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Who is a “qualified alien”: 8 U.S.C. §1641</a></li><li><a href="https://www.irs.gov/pub/irs-dft/f1040s3a--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">2026 Schedule 3-A (draft form)</a></li><li><a href="https://www.irs.gov/publications/p596" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">2026 Publication 596: EITC</a></li><li><a href="https://www.irs.gov/pub/irs-dft/i1040s8--dft.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">2026 Schedule 8812 instructions: ACTC (draft instructions)</a></li><li><a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Education credits, IRS</a></li><li><a href="https://www.irs.gov/pub/irs-pdf/f8863.pdf" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">2026 Form 8863</a></li><li><a href="https://www.law.cornell.edu/uscode/text/26/25A" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">Law: §25A</a> and <a href="https://www.law.cornell.edu/uscode/text/26/1" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">§1(g)</a></li><li><a href="https://www.irs.gov/instructions/i8839" className="text-[#7ba7ff] underline underline-offset-2 hover:text-[#4f7cff]">2026 Form 8839 instructions: adoption</a></li></ul>
              <p className="mb-3">As of December 25, 2026, the Schedule 3-A form is still a draft. The 2026 Schedule 8812 and Form 8863 forms are published, but their instructions are still drafts. Some details may change.</p>
              <h2 className="text-xl font-bold text-[#f0f2f7] mt-10 mb-3">Important notice</h2>
              <p className="mb-3">This article is general information. It is not tax, legal or immigration advice, does not decide whether you qualify, and does not promise a refund. Rules can change. Review your case with a qualified tax preparer and, for immigration matters, with an immigration attorney. This site is not affiliated with or endorsed by the IRS.</p>
            </>
          )}

        </div>

      </article>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] py-6 px-6 mt-8">
        <div className="max-w-3xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <span className="text-xs text-[#8892a4]">© 2026 ScoreMotive</span>
          <div className="flex gap-6">
            <a href={`/${locale}/blog`} className="text-xs text-[#8892a4] hover:text-[#f0f2f7] transition-colors">Blog</a>
            <a href={`/${locale}/glossary`} className="text-xs text-[#8892a4] hover:text-[#f0f2f7] transition-colors">{isEs ? "Glosario" : "Glossary"}</a>
            <a href={`/${locale}/tools`} className="text-xs text-[#8892a4] hover:text-[#f0f2f7] transition-colors">{t.toolsLabel}</a>
            <a href={`/${locale}/legal`} className="text-xs text-[#8892a4] hover:text-[#f0f2f7] transition-colors">Legal</a>
          </div>
        </div>
      </footer>

    </main>
  );
}
