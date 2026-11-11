import { memo } from 'react';
import LanyardBadge from '../reactbits/LanyardBadge';
import WhenVisible from '../reactbits/WhenVisible';

const TEAM = [
  {
    name: 'Francisco',
    role: 'Arquitectura & Core Systems',
    id: 'SNX-001',
    initials: 'FR',
    specialty: 'Sistemas distribuidos & Cloud',
    bandColor: '#6366f1', // Indigo woven band
    accentColor: '#818cf8',
  },
  {
    name: 'David',
    role: 'Backend & Infraestructura',
    id: 'SNX-002',
    initials: 'DA',
    specialty: 'Bases de datos & APIs',
    bandColor: '#a855f7', // Violet woven band
    accentColor: '#c084fc',
  },
  {
    name: 'Victor',
    role: 'Diseño de Producto & Frontend',
    id: 'SNX-003',
    initials: 'VI',
    specialty: 'UI de alta fidelidad & 3D Web',
    bandColor: '#3b82f6', // Electric blue woven band
    accentColor: '#60a5fa',
  },
  {
    name: 'Gabriel',
    role: 'Modelos de IA & Automatización',
    id: 'SNX-004',
    initials: 'GA',
    specialty: 'Agentes & Flujos de trabajo',
    bandColor: '#ec4899', // Magenta/pink woven band
    accentColor: '#f472b6',
  },
];

function TeamLanyard() {
  return (
    <section
      id="equipo"
      className="relative z-10 overflow-hidden bg-obsidian py-24 sm:py-32 border-t border-white/5"
    >
      {/* Background ambient light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full bg-purple-900/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <WhenVisible>
          <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-mono text-purple-300">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span>EQUIPO PRINCIPAL // SYNX LAB</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ingeniería directa, sin intermediarios
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
              Interactúa con las credenciales del equipo técnico. Arrastra las tarjetas para balancearlas o haz clic para voltearlas.
            </p>
          </div>
        </WhenVisible>

        {/* 4 Lanyard Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {TEAM.map((member) => (
            <div key={member.name} className="flex justify-center w-full">
              <LanyardBadge
                name={member.name}
                role={member.role}
                id={member.id}
                initials={member.initials}
                specialty={member.specialty}
                bandColor={member.bandColor}
                accentColor={member.accentColor}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(TeamLanyard);
