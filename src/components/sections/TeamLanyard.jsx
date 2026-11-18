import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, FileText } from 'lucide-react';
import LanyardBadge from '../reactbits/LanyardBadge';
import SpotlightCard from '../reactbits/SpotlightCard';
import FloatingShape from '../reactbits/FloatingShape';
import { TEAM_MEMBERS } from '../../content/team';

const BADGE_COLORS = {
  francisco: { bandColor: '#6366f1', accentColor: '#818cf8' },
  david: { bandColor: '#8b5cf6', accentColor: '#a78bfa' },
  victor: { bandColor: '#3b82f6', accentColor: '#60a5fa' },
  gabriel: { bandColor: '#6366f1', accentColor: '#818cf8' },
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
  { key: 'cv', label: 'CV Digital', Icon: CvIcon },
];

const linkClass =
  'inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#09090b] px-4 py-2 text-sm text-zinc-200 transition-colors duration-200 hover:border-white/25 hover:text-white';

function MemberAvatar({ avatarUrl, initials, name, bandColor }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="group relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 font-mono text-base font-bold text-white shadow-lg"
      style={{
        background: `linear-gradient(135deg, ${bandColor} 0%, #161426 100%)`,
      }}
    >
      {avatarUrl && !imgError ? (
        <img
          src={avatarUrl}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-300"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

function Dossier({ member, bandColor }) {
  const links = LINK_DEFS.filter(
    ({ key }) => member.links?.[key] && member.links[key] !== '#'
  );
  const topTags = (member.tags || []).slice(0, 5);

  return (
    <SpotlightCard className="animate-profile-swap max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-7 md:p-8">
      <div className="flex items-center gap-4">
        <MemberAvatar
          key={member.id}
          avatarUrl={member.avatarUrl || member.photo}
          initials={member.initials}
          name={member.name}
          bandColor={bandColor}
        />
        <div>
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            {member.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-indigo-400">
            {member.role}
          </p>
        </div>
      </div>

      {/* 1 párrafo fluido de biografía */}
      <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-300">
        {member.technicalHeadline}
      </p>

      {/* 3 puntos simples con check (✓) directamente sobre el fondo de la tarjeta */}
      {member.highlights?.length > 0 && (
        <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
          {member.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
            >
              <Check
                size={16}
                strokeWidth={2.3}
                className="mt-1 shrink-0 text-indigo-400"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Máximo 5 etiquetas de especialidad */}
      {topTags.length > 0 && (
        <ul
          className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-6"
          aria-label="Especialidades principales"
        >
          {topTags.map((tag) => (
            <li
              key={tag}
              className="rounded-lg border border-white/10 bg-[#09090b] px-3 py-1 text-xs font-medium text-zinc-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      {/* Botones con iconos SVG oficiales */}
      {links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
          {links.map(({ key, label, Icon }) => (
            <a
              key={key}
              href={member.links[key]}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <Icon />
              <span>{label}</span>
            </a>
          ))}
        </div>
      )}
    </SpotlightCard>
  );
}

function TeamLanyard() {
  const [selectedId, setSelectedId] = useState(TEAM_MEMBERS[0].id);
  const member = TEAM_MEMBERS.find((m) => m.id === selectedId) ?? TEAM_MEMBERS[0];
  const colors = BADGE_COLORS[member.id] ?? BADGE_COLORS.francisco;

  return (
    <section id="equipo" className="relative z-10 overflow-hidden py-20 md:py-24">
      <FloatingShape
        src="/images/shapes/shape-1.webp"
        variant="sphere"
        className="left-5 top-20"
        delay="-4s"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p
          aria-hidden="true"
          className="text-center text-[7vw] md:text-[5.5rem] font-black uppercase tracking-tight text-white/[0.03] select-none pointer-events-none -mb-6 md:-mb-9 leading-none"
        >
          INGENIERÍA
        </p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            Equipo de ingeniería
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12]">
            Ingeniería directa,{' '}
            <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
              sin intermediarios
            </span>
          </h2>
          <p className="mt-4 text-base text-zinc-400 leading-relaxed">
            Cuatro ingenieros que diseñan, construyen y operan lo que entregan. Elige un perfil
            para conocer a cada quien.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          <div className="flex flex-col items-center gap-6 lg:sticky lg:top-24">
            <LanyardBadge
              key={member.id}
              className="mb-20"
              name={member.shortName}
              role={member.role}
              id={member.badgeId}
              initials={member.initials}
              photo={member.photo}
              avatarUrl={member.avatarUrl}
              bandColor={colors.bandColor}
              accentColor={colors.accentColor}
            />

            {/* Botones selectores con indicador deslizante moderno y borde índigo luminoso */}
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
                    className={`relative min-h-11 rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'border border-white/10 bg-[#0d0d14] text-zinc-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="team-selector-pill"
                        className="absolute inset-0 -z-10 rounded-xl border border-indigo-400/50 bg-indigo-500/20"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span>{m.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:pt-4">
            <Dossier key={member.id} member={member} bandColor={colors.bandColor} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(TeamLanyard);
