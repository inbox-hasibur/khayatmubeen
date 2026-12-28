"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Scissors } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/store/useStore";

const QUICK_COMPARISON = [
  {
    styleEn: "Moroccan",
    styleAr: "المغربي",
    necklineEn: "Round, collarless",
    necklineAr: "دائرية بدون ياقة",
    detailEn: "Relaxed fit, embroidery, hood on djellabas",
    detailAr: "قصة مريحة مع تطريز، وقبعة في الجلابية",
    bestForEn: "Everyday, Jummah, Eid",
    bestForAr: "الاستخدام اليومي، الجمعة، العيد",
    href: "/collections",
  },
  {
    styleEn: "Saudi",
    styleAr: "السعودي",
    necklineEn: "Shirt / band collar",
    necklineAr: "ياقة قميص أو ياقة قائمة",
    detailEn: "Buttons and cuffed sleeves",
    detailAr: "أزرار أمامية وأساور بأزرار (كبك)",
    bestForEn: "Formal events, weddings",
    bestForAr: "المناسبات الرسمية والأعراس",
    href: "/customize?cut=saudi",
  },
  {
    styleEn: "Emirati",
    styleAr: "الإماراتي",
    necklineEn: "Collarless",
    necklineAr: "بدون ياقة",
    detailEn: "Long tassel (tarboosh)",
    detailAr: "طربوش طويل في منتصف الصدر",
    bestForEn: "Jummah, Eid",
    bestForAr: "الجمعة والأعياد",
    href: "/customize?cut=emirati",
  },
  {
    styleEn: "Omani",
    styleAr: "العُماني",
    necklineEn: "Round, collarless",
    necklineAr: "دائرية بدون ياقة",
    detailEn: "Neck embroidery and short tassel (furakha)",
    detailAr: "تطريز حول الرقبة وفراخة قصيرة جانبية",
    bestForEn: "Eid, weddings, official wear",
    bestForAr: "الأعياد، الأعراس، واللبس الرسمي",
    href: "/customize?cut=omani-classic",
  },
  {
    styleEn: "Qatari",
    styleAr: "القطري",
    necklineEn: "Shirt collar",
    necklineAr: "ياقة قميص واقفة",
    detailEn: "Structured fabric & pointed placket",
    detailAr: "قماش متماسك ومرد أمامي مدبب",
    bestForEn: "Formal events",
    bestForAr: "المناسبات الرسمية",
    href: "/customize?cut=qatari",
  },
  {
    styleEn: "Kuwaiti (Gov)",
    styleAr: "الكويتي (الرسمي)",
    necklineEn: "Folded shirt collar",
    necklineAr: "ياقة قميص مطوية",
    detailEn: "Crisp structured collar, 1-button identification",
    detailAr: "ياقة قميص مرتبة وتفصيل متزن",
    bestForEn: "Government, office, formal",
    bestForAr: "الجهات الحكومية والعمل الرسمي",
    href: "/customize?cut=kuwaiti-gov",
  },
  {
    styleEn: "Bahraini Abboodi",
    styleAr: "البحريني (العبودي)",
    necklineEn: "Open center collar gap",
    necklineAr: "فتحة مفتوحة في منتصف الياقة",
    detailEn: "V-shape notch or sharp box gap",
    detailAr: "فتحة V أو مربعة حادة في الوسط",
    bestForEn: "Daily luxury, weddings, Gulf style",
    bestForAr: "الأناقة اليومية والمناسبات",
    href: "/customize?cut=bahraini-abboodi",
  },
];

const BLOG_FAQS = [
  {
    qEn: "What's the difference between a thobe and a jubba?",
    qAr: "ما الفرق بين الثوب والجبة؟",
    aEn: "They are largely the same garment. 'Thobe' (or thawb) is common in the Gulf, while 'jubba' is often used in South Asia and the UK. Both describe a long, ankle-length robe for men.",
    aAr: "هما تقريباً نفس القطعة. يُستخدم لفظ «ثوب» أو «دشداشة» أو «كندورة» في الخليج، بينما يشيع لفظ «جبة» في جنوب آسيا وبريطانيا.",
  },
  {
    qEn: "Is a kandura the same as a thobe?",
    qAr: "هل الكندورة هي نفسها الثوب؟",
    aEn: "Yes. Kandura is the regional name used in the UAE for the Emirati thobe, characterized by its collarless neckline and long central tarboosh tassel.",
    aAr: "نعم. الكندورة هي الاسم المستخدم في الإمارات للثوب الإماراتي المعروف بعدم وجود ياقة والطربوش الطويل.",
  },
  {
    qEn: "What size thobe should I get?",
    qAr: "كيف أختار مقاس الثوب المناسب؟",
    aEn: "Traditional thobe sizes like 52, 54, 56, 58, and 60 usually refer to the garment length in inches. For the best tailored fit across chest, shoulder, sleeve, and neck, enter your exact 8-point measurements in our Bespoke Spec Studio.",
    aAr: "تشير المقاسات مثل 52 و54 و56 و58 و60 عادةً إلى الطول بالإنش. ولأفضل تفصيل دقيق، يمكنك إدخال مقاساتك الثمانية مباشرة في استوديو التفصيل.",
  },
  {
    qEn: "Which thobe is most comfortable for hot climates?",
    qAr: "أي ثوب هو الأكثر راحة للأجواء الحارة؟",
    aEn: "Collarless cuts like the Moroccan gandoura, Emirati kandura, and Omani dishdasha in breathable Japanese Toyobo or Belgian summer linen offer maximum airflow and comfort in warm weather.",
    aAr: "القصات بدون ياقة مثل القندورة المغربية والكندورة الإماراتية والدشداشة العُمانية المصنوعة من تويوبو الياباني أو الكتان الصيفي هي الأكثر راحة وتهوية.",
  },
];

export default function TypesOfThobesArticlePage() {
  const lang = useStore((s) => s.lang);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="bg-ivory pb-24 lg:pb-16">
      {/* Header Banner */}
      <header className="relative overflow-hidden bg-charcoal py-16 text-ivory md:py-24">
        <img
          src="/images/hero-gcc.jpg"
          alt="Moroccan vs Saudi vs Emirati vs Omani Thobes"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 md:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold hover:text-gold-light"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{lang === "ar" ? "العودة إلى المدونة" : "Back to Blog"}</span>
          </Link>

          <h1 className="mt-5 font-display text-3xl font-medium leading-tight md:text-5xl">
            {lang === "ar"
              ? "أنواع الثياب موضّحة: المغربي مقابل السعودي مقابل الإماراتي مقابل العُماني"
              : "Types of Thobes Explained: Moroccan vs Saudi vs Emirati vs Omani"}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sand/85 md:text-base">
            {lang === "ar"
              ? "دليل مبسّط من خياط مبين في العقر، شناص، عُمان (خبرة ٣٨ عاماً) لمساعدتك في التمييز بين كل قصة واختيار التصميم الأنسب لك."
              : "A practical guide from Mobin Gents Tailor in Aqar, Shinas, Oman (38 years of tailoring mastery) explaining every major regional cut and how to tell them apart."}
          </p>
        </div>
      </header>

      {/* Main Article Content */}
      <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 md:px-8 md:py-16">
        <p className="text-base leading-relaxed text-ink">
          {lang === "ar"
            ? "الثوب هو رداء رجالي طويل يصل إلى الكاحل يُرتدى في العالم العربي وشمال أفريقيا، وتختلف تسميته من بلد لآخر: ثوب، دشداشة، كندورة، جبة، أو قندورة. لكل منطقة قصّتها الخاصة وياقتها وتفاصيلها الدقيقة."
            : "A thobe is a long, ankle-length robe worn by men across the Arab world and North Africa. It goes by many names: thobe, thawb, jubba, kandura, dishdasha, and gandoura. Each region has its own cut, neckline, and subtle details."}
        </p>

        {/* Quick Comparison Table (inspired by user screenshot) */}
        <section>
          <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
            {lang === "ar" ? "مقارنة سريعة" : "Quick comparison"}
          </h2>
          <div className="mt-5 overflow-x-auto border border-sand-dark bg-sand/20">
            <table className="w-full min-w-[600px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-sand-dark bg-sand/60 text-charcoal">
                  <th className="px-4 py-3.5 text-start font-semibold">
                    {lang === "ar" ? "الأسلوب" : "Style"}
                  </th>
                  <th className="px-4 py-3.5 text-start font-semibold">
                    {lang === "ar" ? "الياقة" : "Neckline"}
                  </th>
                  <th className="px-4 py-3.5 text-start font-semibold">
                    {lang === "ar" ? "التفاصيل الأساسية" : "Key detail"}
                  </th>
                  <th className="px-4 py-3.5 text-start font-semibold">
                    {lang === "ar" ? "الأنسب لـ" : "Best for"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-dark">
                {QUICK_COMPARISON.map((row) => (
                  <tr key={row.styleEn} className="transition hover:bg-sand/40">
                    <td className="px-4 py-3.5 font-semibold text-charcoal">
                      <Link href={row.href} className="hover:text-gold-dark hover:underline">
                        {lang === "ar" ? row.styleAr : row.styleEn}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-ink/90">
                      {lang === "ar" ? row.necklineAr : row.necklineEn}
                    </td>
                    <td className="px-4 py-3.5 text-ink/90">
                      {lang === "ar" ? row.detailAr : row.detailEn}
                    </td>
                    <td className="px-4 py-3.5 text-ink/90">
                      {lang === "ar" ? row.bestForAr : row.bestForEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Regional Style Sections */}
        <div className="space-y-10">
          <section className="border-b border-sand-dark pb-8">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              {lang === "ar"
                ? "الثوب المغربي (قندورة، قفطان، وجلابية)"
                : "Moroccan thobes (gandoura, kaftan and djellaba)"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {lang === "ar"
                ? "تتميز الأزياء المغربية بياقة دائرية بدون قبة وقصة مريحة واسعة مع تطريز أنيق حول الرقبة والصدر. وتشمل ثلاثة أنواع رئيسية: القندورة الصيفية الخفيفة، القفطان الأكثر ترتيباً وتماسكاً، والجلابية الشتوية المزودة بقبعة."
                : "Moroccan thobes are known for their round, collarless neckline and relaxed, flowing fit, often decorated with embroidery around the neck and down the front. The three main types are the light Gandoura (ideal for summer and everyday wear), the smarter structured Kaftan, and the long-sleeved hooded Djellaba made for cooler weather."}
            </p>
            <p className="mt-2 text-xs font-medium text-gold-dark">
              {lang === "ar"
                ? "الأنسب لـ: الراحة، الاستخدام اليومي، صلاة الجمعة، والأعياد."
                : "Best for: comfort, everyday wear, Jummah, and Eid."}
            </p>
          </section>

          <section className="border-b border-sand-dark pb-8">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              {lang === "ar" ? "الثوب السعودي" : "Saudi thobes"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {lang === "ar"
                ? "يأتي الثوب السعودي بياقة مرتبة أو ياقة قميص وأزرار أمامية وأساور بأزرار، ما يمنحه إطلالة رسمية أنيقة تشبه القميص الطويل. يُفضل اللون الأبيض في المناسبات الرسمية والألوان الداكنة في الشتاء."
                : "The Saudi thobe features a shirt or structured band collar, button front (often two vertical collar buttons), and cuffed sleeves, giving it a crisp, tailored look. White is classic for formal occasions, while richer dark tones shine in winter."}
            </p>
            <Link
              href="/customize?cut=saudi"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark hover:underline"
            >
              <span>{lang === "ar" ? "فصّل الثوب السعودي" : "Customize a Saudi Thobe"}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </section>

          <section className="border-b border-sand-dark pb-8">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              {lang === "ar" ? "الكندورة الإماراتية" : "Emirati thobes (kandura)"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {lang === "ar"
                ? "تتميز الكندورة الإماراتية بياقة دائرية بسيطة بدون أزرار ظاهرة، مع طربوش طويل يتدلى في منتصف الصدر. قصة نظيفة وأنيقة تمنح مظهراً هادئاً وفخماً في الوقت نفسه."
                : "The Emirati kandura has a collarless neckline and a long braided tassel (tarboosh) hanging from the center front. The silhouette is clean, minimal, and free of visible buttons."}
            </p>
            <Link
              href="/customize?cut=emirati"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark hover:underline"
            >
              <span>{lang === "ar" ? "فصّل الكندورة الإماراتية" : "Customize an Emirati Kandura"}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </section>

          <section className="border-b border-sand-dark pb-8">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              {lang === "ar" ? "الدشداشة العُمانية" : "Omani thobes (dishdasha)"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {lang === "ar"
                ? "تتميز الدشداشة العُمانية بياقة دائرية بدون قبة محاطة بتطريز السنجاف اليدوي الدقيق مع فراخة جانبية قصيرة، ما يضيف لمسة تراثية أنيقة في الأعياد والأعراس والمناسبات الرسمية."
                : "The Omani dishdasha has a round, collarless neckline framed with fine Sanjaf embroidery and a short side tassel (furakha). Crafted by our Aqar, Shinas master tailors since 1988, both Classic and Official Government Standard cuts are available."}
            </p>
            <Link
              href="/customize?cut=omani-classic"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark hover:underline"
            >
              <span>{lang === "ar" ? "فصّل الدشداشة العُمانية" : "Customize an Omani Dishdasha"}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </section>

          <section className="border-b border-sand-dark pb-8">
            <h2 className="font-display text-2xl font-medium text-charcoal">
              {lang === "ar" ? "الثوب القطري والكويتي والبحريني (العبودي)" : "Qatari, Kuwaiti & Bahraini Abboodi thobes"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {lang === "ar"
                ? "يتميز الثوب القطري بياقة قميص متماسكة وقماش مصقول، بينما يأتي الكويتي الرسمي بياقة قميص مطوية متزنة. أما العبودي البحريني فيُعرف بفتحة الوسط المفتوحة في الياقة (على شكل V أو مربعة حادة)."
                : "Qatari thobes pair a crisp shirt-style collar with structured fabric and a pointed concealed placket. Kuwaiti Government Standard uses a folded shirt collar, while Bahraini Abboodi thobes are defined by their signature open center collar gap—either V-shaped or a sharp square box opening."}
            </p>
            <div className="mt-3 flex flex-wrap gap-4">
              <Link
                href="/customize?cut=qatari"
                className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:underline"
              >
                <span>{lang === "ar" ? "تفصيل قطري" : "Customize Qatari"}</span>
                <ArrowRight className="h-3 w-3 rtl:rotate-180" />
              </Link>
              <Link
                href="/customize?cut=kuwaiti-gov"
                className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:underline"
              >
                <span>{lang === "ar" ? "تفصيل كويتي رسمي" : "Customize Kuwaiti Gov"}</span>
                <ArrowRight className="h-3 w-3 rtl:rotate-180" />
              </Link>
              <Link
                href="/customize?cut=bahraini-abboodi"
                className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:underline"
              >
                <span>{lang === "ar" ? "تفصيل عبودي بحريني" : "Customize Abboodi"}</span>
                <ArrowRight className="h-3 w-3 rtl:rotate-180" />
              </Link>
            </div>
          </section>
        </div>

        {/* Which thobe should I choose? */}
        <section className="rounded border border-sand-dark bg-sand/40 p-6 md:p-8">
          <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
            {lang === "ar" ? "أي ثوب يجب أن أختار؟" : "Which thobe should I choose?"}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink">
            <li>
              <strong>{lang === "ar" ? "للراحة والاستخدام اليومي:" : "For comfort and everyday wear:"}</strong>{" "}
              {lang === "ar"
                ? "قندورة مغربية أو قفطان أو دشداشة عُمانية بقطن ياباني خفيف."
                : "a Moroccan gandoura or kaftan, or a breathable Japanese Toyobo Omani dishdasha."}
            </li>
            <li>
              <strong>{lang === "ar" ? "للأعراس والمناسبات الرسمية:" : "For a wedding or formal event:"}</strong>{" "}
              {lang === "ar"
                ? "ثوب سعودي أو قطري بياقة واقفة، أو كويتي رسمي."
                : "a Saudi, Qatari, or Kuwaiti Government collared thobe."}
            </li>
            <li>
              <strong>{lang === "ar" ? "للأعياد:" : "For Eid:"}</strong>{" "}
              {lang === "ar"
                ? "دشداشة عُمانية بالفراخة أو كندورة إماراتية بالطربوش."
                : "an Emirati kandura or Omani dishdasha with refined tassel detailing."}
            </li>
            <li>
              <strong>{lang === "ar" ? "لفصل الشتاء:" : "For winter:"}</strong>{" "}
              {lang === "ar"
                ? "ثوب صوف ميرينو إيطالي أو هيرنغ بون بريطاني، أو جلابية مغربية."
                : "an Italian Merino wool or British herringbone winter thobe, or a hooded Moroccan djellaba."}
            </li>
          </ul>
        </section>

        {/* FAQs */}
        <section>
          <h2 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
            {lang === "ar" ? "الأسئلة الشائعة" : "Frequently asked questions"}
          </h2>
          <div className="mt-5 space-y-3">
            {BLOG_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-sand-dark bg-ivory">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-charcoal"
                  >
                    <span>{lang === "ar" ? item.qAr : item.qEn}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-gold-dark transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-sand-dark px-5 py-4 text-sm leading-relaxed text-muted">
                      {lang === "ar" ? item.aAr : item.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Box */}
        <section className="flex flex-col items-start justify-between gap-5 bg-charcoal p-8 text-ivory sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
              {lang === "ar" ? "خياط مبين • العقر، شناص" : "MOBIN GENTS TAILOR • AQAR, SHINAS"}
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium">
              {lang === "ar"
                ? "جاهز لتفصيل ثوبك حسب مواصفاتك؟"
                : "Ready to configure your custom thobe?"}
            </h3>
          </div>
          <Link
            href="/customize"
            className="btn-luxury inline-flex shrink-0 items-center gap-2 bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:bg-gold-light"
          >
            <Scissors className="h-4 w-4" />
            <span>{lang === "ar" ? "افتح استوديو التفصيل" : "Open Bespoke Studio"}</span>
          </Link>
        </section>
      </div>
    </article>
  );
}
