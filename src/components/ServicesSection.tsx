import { Globe, Palette, Server, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG, type ServiceItem } from '../data/portfolio';

function ServiceIllustration({ id }: { id: ServiceItem['id'] }) {
  switch (id) {
    case 'web-development':
      return (
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20">
          <Globe className="h-6 w-6" />
        </div>
      );
    case 'android-development':
      return (
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 text-white shadow-md shadow-violet-600/20">
          <Smartphone className="h-6 w-6" />
        </div>
      );
    case 'ui-ux-design':
      return (
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20">
          <Palette className="h-6 w-6" />
        </div>
      );
    case 'backend-development':
      return (
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/20">
          <Server className="h-6 w-6" />
        </div>
      );
    default:
      return null;
  }
}

function getCardGradient(accent: ServiceItem['accent']) {
  switch (accent) {
    case 'blue':
      return 'from-blue-50/90 via-white to-white dark:from-blue-950/35 dark:via-[#0B1126] dark:to-[#0B1126]';
    case 'purple':
      return 'from-violet-50/90 via-white to-white dark:from-violet-950/35 dark:via-[#0B1126] dark:to-[#0B1126]';
    case 'orange':
      return 'from-orange-50/80 via-white to-white dark:from-orange-950/25 dark:via-[#0B1126] dark:to-[#0B1126]';
    case 'indigo':
      return 'from-indigo-50/90 via-white to-white dark:from-indigo-950/35 dark:via-[#0B1126] dark:to-[#0B1126]';
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-white dark:bg-[#060918]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-violet-600 dark:text-violet-400">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            What I Do
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Core development disciplines I actively practice and build projects with across web, Android, and backend engineering.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PORTFOLIO_CONFIG.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-gradient-to-br ${getCardGradient(
                service.accent
              )} p-6 sm:p-7 hover:-translate-y-1 hover:border-blue-400/70 dark:hover:border-blue-500/60 transition-all duration-200`}
            >
              <div className="flex items-start justify-between gap-4">
                <ServiceIllustration id={service.id} />
                <span className="font-mono text-sm font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                  {service.number}.
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {service.description}
              </p>

              <p className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 text-xs font-medium text-slate-500 dark:text-slate-400">
                {service.focusAreas.join(' · ')}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
