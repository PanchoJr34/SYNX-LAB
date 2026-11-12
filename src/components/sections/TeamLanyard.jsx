import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText } from 'lucide-react';
import LanyardBadge from '../reactbits/LanyardBadge';
import { TEAM_MEMBERS } from '../../content/team';

// Badge colors per member (indigo / violet / blue / pink)
const BADGE_COLORS = {
  francisco: { bandColor: '#6366f1', accentColor: '#818cf8' },
  david: { bandColor: '#a855f7', accentColor: '#c084fc' },
  victor: { bandColor: '#3b82f6', accentColor: '#60a5fa' },
  gabriel: { bandColor: '#ec4899', accentColor: '#f472b6' },
};

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function CvIcon() {
  return <FileText className="w-4 h-4" aria-hidden="true" />;
}

const LINK_DEFS = [
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'github', label: 'GitHub', Icon: GitHubIcon },
  { key: 'cv', label: 'CV digital', Icon: CvIcon },
];

const linkClass =
  'inline-flex min-h-10 items-center gap-2 rounded-md border border-white/10 px-3.5 py-2 text-sm text-zinc-200 transition-[color,background-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60';

function Label({ children }) {
  return <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">{children}</h4>;
}

function Dossier({ member }) {
  const links = LINK_DEFS.filter(
    ({ key }) => member.links[key] && member.links[key] !== '#'
  );

  return (
    <div className="max-w-2xl">
      <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{member.name}</h3>
      <p className="mt-1 text-zinc-300">{member.role}</p>

      <p className="mt-6 text-base leading-relaxed text-zinc-300 text-pretty">{member.bio}</p>

      {member.experience?.length > 0 ? (
        <section className="mt-10">
          <Label>Experiencia</Label>
          <ol className="mt-4 space-y-6 border-l border-white/10 pl-5">
            {member.experience.map((job) => (
              <li key={`${job.org}-${job.period}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[23.5px] top-2 h-1.5 w-1.5 rounded-full bg-zinc-500 ring-4 ring-obsidian"
                />
                <div className="flex flex-col gap-x-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="text-sm font-medium text-white">
                    {job.role} <span className="font-normal text-zinc-400">· {job.org}</span>
                  </p>
                  <p className="shrink-0 text-xs tabular-nums text-zinc-500">{job.period}</p>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {job.points.map((pt) => (
                    <li key={pt} className="text-sm leading-relaxed text-zinc-400 text-pretty">
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        member.highlights?.length > 0 && (
          <section className="mt-8">
            <Label>En qué trabaja</Label>
            <ul className="mt-3 space-y-2">
              {member.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                  <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      )}

      {member.projects?.length > 0 && (
        <section className="mt-10">
          <Label>Proyectos</Label>
          <ul className="mt-4 grid gap-5 sm:grid-cols-3">
            {member.projects.map((pr) => (
              <li key={pr.name}>
                <p className="text-sm font-medium text-white">{pr.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{pr.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <Label>Formación</Label>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{member.education}</p>
        {member.recognition && (
          <p className="mt-1 text-sm leading-relaxed text-zinc-300">{member.recognition}</p>
        )}
      </section>

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Áreas">
        {member.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-zinc-300">
            {tag}
          </li>
        ))}
      </ul>

      {links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2 border-t border-white/5 pt-6">
          {links.map(({ key, label, Icon }) => (
            <a
              key={key}
              href={member.links[key]}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <Icon />
              {label}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function TeamLanyard() {
  const [selectedId, setSelectedId] = useState(TEAM_MEMBERS[0].id);
  const reduceMotion = useReducedMotion();
  const member = TEAM_MEMBERS.find((m) => m.id === selectedId) ?? TEAM_MEMBERS[0];
  const colors = BADGE_COLORS[member.id];

  return (
    <section
      id="equipo"
      className="relative z-10 overflow-x-clip bg-obsidian py-24 md:py-32 border-t border-white/5"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
              Equipo
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Ingeniería directa, sin intermediarios
            </h2>
            <p className="mt-4 text-base text-zinc-400 leading-relaxed">
              Cuatro ingenieros que diseñan, construyen y operan lo que entregan. Elige un perfil
              para conocer a cada quien.
            </p>
          </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          {/* Left: badge + selector */}
          <div className="flex flex-col items-center gap-6 lg:sticky lg:top-24">
            <LanyardBadge
              key={member.id}
              className="mb-20"
              name={member.shortName}
              role={member.role}
              id={member.badgeId}
              initials={member.initials}
              photo={member.photo}
              bandColor={colors.bandColor}
              accentColor={colors.accentColor}
            />
            <div
              role="group"
              aria-label="Seleccionar integrante del equipo"
              className="grid w-full max-w-xs grid-cols-2 gap-2 sm:max-w-sm sm:grid-cols-4 lg:max-w-xs lg:grid-cols-2"
            >
              {TEAM_MEMBERS.map((m) => {
                const active = m.id === member.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(m.id)}
                    className={`min-h-11 rounded-md border px-3 py-2 text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${
                      active
                        ? 'border-white/25 bg-white/[0.08] text-white'
                        : 'border-white/10 bg-transparent text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {m.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: dossier */}
          <div className="min-w-0 lg:pt-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={member.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
              >
                <Dossier member={member} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(TeamLanyard);
