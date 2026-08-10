import FadeIn from '../components/FadeIn';
import { SERVICES } from '../data/site';

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-10 rounded-t-[40px] bg-ivory px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn as="h2" delay={0} y={40}>
        <span
          className="heading-dark mb-16 block text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(2.6rem, 9.5vw, 132px)' }}
        >
          Services
        </span>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn
            key={service.number}
            delay={i * 0.1}
            y={30}
            className="flex flex-col gap-4 border-t py-8 sm:flex-row sm:items-start sm:gap-8 sm:py-10 md:gap-12 md:py-12"
            style={{ borderColor: 'rgba(28, 46, 63, 0.18)' }}
          >
            <span
              className="shrink-0 font-black leading-none text-goldDk"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 116px)' }}
            >
              {service.number}
            </span>

            <div className="flex flex-col gap-3 pt-1">
              <h3
                className="font-semibold uppercase leading-tight tracking-tight text-navy"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
              >
                {service.name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed text-navy/80"
                style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.2rem)' }}
              >
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
        <div className="border-t" style={{ borderColor: 'rgba(28, 46, 63, 0.18)' }} />
      </div>
    </section>
  );
}
