import Image from 'next/image';
import Link from 'next/link';
import Card from '../../components/ui/Card';
import SectionHeader from '../../components/ui/SectionHeader';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { classes as cx } from '@/lib/classes';
import { getDictionary } from '@/app/i18n/dictionaries';
import { Lang, languages } from '@/app/i18n/config';

export async function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function Home({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const dict = await getDictionary(lang);

  return (
    <div className={cx.page}>
      {/* Controles UI */}
      <LanguageSwitcher currentLang={lang} />
      <ThemeToggle />

      <main className={cx.grid}>
        {/* Avatar */}
        <Card className={cx.avatarWrap}>
          <Image
            src="/avatar.jpg"
            alt="avatar"
            width={300}
            height={300}
            className="object-cover"
          />
        </Card>

        {/* Intro */}
        <Card className={cx.intro}>
          <p className="text-[color:var(--text)]/95 leading-relaxed">{dict.intro}</p>
        </Card>

        {/* Intereses */}
        <Card className={cx.interests}>
          <span className={cx.chipTitle}>{dict.sections.interests.title}</span>
          <ul className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {dict.sections.interests.items.map((item) => (
              <li key={item} className="ui-pill">
                {item}
              </li>
            ))}
          </ul>
        </Card>

        {/* Experiencia: izquierda */}
        <Card className={cx.expLeft}>
          <SectionHeader
            title={dict.sections.experience.freelance.title}
            subtitle={dict.sections.experience.freelance.role}
            period={dict.sections.experience.freelance.period}
          />
          <ul className="list-disc list-inside text-[color:var(--text)]/95 text-sm mt-6 space-y-2">
            {dict.sections.experience.freelance.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Card>

        {/* Experiencia: derecha */}
        <Card className={cx.expRight}>
          <SectionHeader
            title={dict.sections.experience.meetzed.title}
            subtitle={dict.sections.experience.meetzed.role}
            period={dict.sections.experience.meetzed.period}
          />
          <ul className="list-disc list-inside text-[color:var(--text)]/95 text-sm mt-6 space-y-2">
            {dict.sections.experience.meetzed.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Card>

        {/* Herramientas de diseño */}
        <Card className={cx.toolsDesign}>
          <span className={cx.chipTitle}>{dict.sections.designTools}</span>
          <span className="ui-pill font-bold text-xl bg-[#360300] text-[#da9f4c]">Ai</span>
          <span className="ui-pill font-bold text-xl bg-[#0b172a] text-[#74aaf2]">Ps</span>
          <span className="ui-pill font-bold text-xl bg-[#59051e] text-[#d84b6f]">Id</span>
          <span className="ui-pill font-bold text-xl bg-[#480d30] text-[#de6ff0]">Xd</span>
        </Card>

        {/* Educación */}
        <Card className={cx.education}>
          {/* HS */}
          <article className="w-full">
            <div className="ui-card-head border-b border-[color:var(--chip-divider)] pb-6">
              <div className="flex flex-col">
                <h2 className="ui-title-lg">{dict.sections.education.highSchool.title}</h2>
                <p className="ui-muted text-lg">{dict.sections.education.highSchool.field}</p>
                <p className="ui-muted text-sm">{dict.sections.education.highSchool.location}</p>
              </div>
              <span className={cx.period}>{dict.sections.education.highSchool.period}</span>
            </div>
          </article>
          {/* Diploma */}
          <article className="w-full">
            <div className="ui-card-head border-b border-[color:var(--chip-divider)] pb-6">
              <div className="flex flex-col">
                <h2 className="ui-title-lg">{dict.sections.education.diploma.title}</h2>
                <p className="ui-muted text-lg">{dict.sections.education.diploma.field}</p>
                <p className="ui-muted text-sm">{dict.sections.education.diploma.location}</p>
              </div>
              <span className={cx.period}>{dict.sections.education.diploma.period}</span>
            </div>
          </article>
          {/* Graduation */}
          <article className="w-full">
            <div className="ui-card-head">
              <div className="flex flex-col">
                <h2 className="ui-title-lg">{dict.sections.education.graduation.title}</h2>
                <p className="ui-muted text-lg">{dict.sections.education.graduation.field}</p>
                <p className="ui-muted text-sm">{dict.sections.education.graduation.location}</p>
              </div>
              <span className={cx.period}>{dict.sections.education.graduation.period}</span>
            </div>
          </article>
        </Card>

        {/* Herramientas de edición */}
        <Card className={cx.toolsEdit}>
          <span className={cx.chipTitle}>{dict.sections.editingTools}</span>
          <span className="ui-pill font-bold text-xl bg-[#000155] text-[#a0a0f9]">Ae</span>
          <span className="ui-pill font-bold text-xl bg-[#02035e] text-[#9997f9]">Pr</span>
        </Card>

        {/* Idiomas */}
        <Card className={cx.langs}>
          <span className={cx.chipTitle}>{dict.sections.languages}</span>
          <span className="text-4xl">🇮🇳</span>
          <span className="text-4xl">🇬🇧</span>
          <span className="text-4xl">🇺🇸</span>
        </Card>

        {/* Portfolio */}
        <Card className={cx.portfolio}>
          <span className={cx.chipTitle}>{dict.sections.portfolio.title}</span>
          <ul className="flex items-center gap-2 sm:gap-3 flex-wrap mt-1">
            {dict.sections.portfolio.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="ui-pill inline-flex items-center gap-2 hover:opacity-90"
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.icon ? <span aria-hidden>{l.icon}</span> : null}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        {/* Details */}
        <Card className={cx.details}>
          <span className={cx.chipTitle}>{dict.sections.details.title}</span>
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap mt-1">
            {dict.sections.details.items.map((it) =>
              it.href ? (
                <Link
                  key={(it.icon ?? '') + it.text}
                  href={it.href}
                  className="ui-pill inline-flex items-center gap-2 hover:opacity-90"
                >
                  {it.icon ? <span aria-hidden>{it.icon}</span> : null}
                  {it.text}
                </Link>
              ) : (
                <span
                  key={(it.icon ?? '') + it.text}
                  className="ui-pill inline-flex items-center gap-2"
                >
                  {it.icon ? <span aria-hidden>{it.icon}</span> : null}
                  {it.text}
                </span>
              )
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}