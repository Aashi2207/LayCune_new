import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import { APPROACH_POINTS } from '../data/site';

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
            style={{ fontSize: 'clamp(2.6rem, 9.5vw, 132px)' }}
          >
            How we work
          </span>
        </FadeIn>

        <AnimatedText
          text="We work in layers. We start with the problem, not the technology — understanding how your business works, where things get stuck, and what is happening beneath the surface. Then we break the complexity down, make sense of it, and build step by step. Sometimes that becomes an AI system or an automated workflow. Sometimes it is simply a fast, well-designed website. Like the earliest systems of writing, we believe good technology starts by making complexity understandable — then turning that understanding into something useful."
          className="max-w-[760px] text-center font-medium leading-relaxed text-mist"
          style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}
        />
      </div>

      <div className="relative z-10 mt-16 grid w-full max-w-5xl grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
        {APPROACH_POINTS.map((point, i) => (
          <FadeIn key={point.title} delay={0.1 * i} y={24} className="text-center">
            <p
              className="font-semibold uppercase tracking-[0.14em] text-goldLt"
              style={{ fontSize: 'clamp(1rem, 1.7vw, 1.3rem)' }}
            >
              {point.title}
            </p>
            <p className="mx-auto mt-3 max-w-[280px] text-sm font-light leading-relaxed text-muted sm:text-[0.95rem]">
              {point.description}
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
