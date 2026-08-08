import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import { APPROACH_STATS } from '../data/site';

const DECOR = [
  {
    src: '/visuals/obj-orbit.svg',
    className:
      'absolute top-[4%] left-[1%] w-[110px] sm:left-[2%] sm:w-[150px] md:left-[4%] md:w-[200px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: '/visuals/obj-chevron.svg',
    className:
      'absolute bottom-[8%] left-[3%] w-[95px] sm:left-[6%] sm:w-[130px] md:left-[10%] md:w-[175px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: '/visuals/obj-nodes.svg',
    className:
      'absolute top-[4%] right-[1%] w-[110px] sm:right-[2%] sm:w-[150px] md:right-[4%] md:w-[200px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: '/visuals/obj-blocks.svg',
    className:
      'absolute bottom-[8%] right-[3%] w-[100px] sm:right-[6%] sm:w-[140px] md:right-[10%] md:w-[190px]',
    delay: 0.3,
    x: 80,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center bg-ink px-5 py-20 sm:px-8 md:px-10"
    >
      {DECOR.map((item) => (
        <FadeIn
          key={item.src + item.delay}
          delay={item.delay}
          duration={0.9}
          x={item.x}
          y={0}
          className={`pointer-events-none select-none ${item.className}`}
        >
          <img src={item.src} alt="" aria-hidden className="w-full opacity-80" width={400} height={400} />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn as="h2" delay={0} y={40}>
          <span
            className="hero-heading block text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            How we work
          </span>
        </FadeIn>

        <AnimatedText
          text="We are a small senior team that has spent years putting machine learning into places where it has to hold up — support queues, back offices, operations desks. We start with one painful workflow, prove it in weeks, and only then widen the scope. No pilots that never ship."
          className="max-w-[620px] text-center font-medium leading-relaxed text-mist"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />
      </div>

      <div className="relative z-10 mt-16 grid w-full max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
        {APPROACH_STATS.map((stat, i) => (
          <FadeIn key={stat.value} delay={0.1 * i} y={24} className="text-center">
            <p className="font-bold text-goldLt" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)' }}>
              {stat.value}
            </p>
            <p className="mx-auto mt-2 max-w-[220px] text-sm font-light leading-snug text-muted">
              {stat.label}
            </p>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.2} y={20} className="relative z-10 mt-16 sm:mt-20 md:mt-24">
        <ContactButton label="Start a project" />
      </FadeIn>
    </section>
  );
}
