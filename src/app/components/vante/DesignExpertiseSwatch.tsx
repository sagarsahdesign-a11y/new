import { useEffect, useState } from 'react';
import SwatchAccordionCore from './SwatchAccordionCore';
import imgZenTrade from '../../../assets/zentrade-card-cover.jpg';
import imgMountainBrew from '../../../assets/mountainbrew-card-cover.jpg';
import imgAirX from '../../../assets/airx-card-cover.jpg';
import imgActivePulse from '../../../assets/activepulse-card-cover.jpg';
import imgZumlo from '../../../assets/zumlo-card-cover.jpg';
import imgShieldUX from '../../../assets/shieldux-uiux-cover.jpg';

const expertiseItems = [
  {
    title: 'Product Design',
    description:
      'Turning complex requirements into intuitive digital experiences, from early concepts to production-ready interfaces.',
    tags: 'Product Strategy, User Flows, UI Systems',
    color: '#DCE4F5',
    focus: 65,
    button: 'View ZenTrade',
    link: '/work/zentrade',
    newTab: false,
    image: {
      src: imgZenTrade,
      alt: 'ZenTrade — Product Design Case Study',
    },
  },
  {
    title: 'Mobile App Design',
    description:
      'Designing iOS and Android experiences with intuitive navigation, familiar patterns and thoughtful interactions.',
    tags: 'iOS & Android, Navigation, Mobile UI',
    color: '#EAE3D5',
    focus: 62,
    button: 'View Mountain Brew',
    link: '/work/mountainbrew',
    newTab: false,
    image: {
      src: imgMountainBrew,
      alt: 'Mountain Brew — Mobile App Design Case Study',
    },
  },
  {
    title: 'Web & SaaS Design',
    description:
      'Simplifying complex workflows, dashboards and data-heavy interfaces through clear information hierarchy.',
    tags: 'Web Apps, Dashboards, Information Architecture',
    color: '#DCE7F2',
    focus: 68,
    button: 'View on Behance',
    link: 'https://www.behance.net/sagarsahdesign',
    newTab: true,
    videoSrc: '/videos/showcase/02-billora.mp4',
    image: {
      src: imgAirX,
      alt: 'AirX — Web & SaaS Design Case Study',
    },
  },
  {
    title: 'UX Research & Strategy',
    description:
      'Understanding user behaviour, identifying pain points and translating insights into informed design decisions.',
    tags: 'User Research, Pain Points, Journey Mapping',
    color: '#F2E2D9',
    focus: 60,
    button: 'View Zumlo',
    link: '/work/zumlo',
    newTab: false,
    image: {
      src: imgZumlo,
      alt: 'Zumlo — UX Research & Strategy Case Study',
    },
  },
  {
    title: 'Design Systems',
    description:
      'Building reusable components, design tokens and scalable design patterns that keep products consistent as they grow.',
    tags: 'Components, Design Tokens, Documentation',
    color: '#E3ECE6',
    focus: 66,
    button: 'View on Behance',
    link: 'https://www.behance.net/sagarsahdesign',
    newTab: true,
    videoSrc: '/videos/showcase/03-formera.mp4',
    image: {
      src: imgActivePulse,
      alt: 'ActivePulse — Design Systems Case Study',
    },
  },
  {
    title: 'Interaction & Prototyping',
    description:
      'Creating interactive prototypes, meaningful transitions and micro-interactions that make products feel natural to use.',
    tags: 'Prototyping, Micro-interactions, Motion',
    color: '#E5E4EC',
    focus: 64,
    button: 'View on Behance',
    link: 'https://www.behance.net/sagarsahdesign',
    newTab: true,
    videoSrc: '/videos/showcase/07-sunriot.mp4',
    image: {
      src: imgShieldUX,
      alt: 'ShieldUX — Interaction & Prototyping',
    },
  },
];

export function DesignExpertiseSwatch() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <div className="w-full md:h-[580px] lg:h-[620px]">
      <SwatchAccordionCore
        items={expertiseItems}
        openItem={0}
        trigger={isDesktop ? 'hover' : 'click'}
        stripLink={true}
        autoplay={false}
        direction={isDesktop ? 'horizontal' : 'vertical'}
        narrowLayout="image"
        stripWidth={86}
        barHeight={56}
        numbers={true}
        scrim={true}
        textColor="#141414"
        buttonColor="#141414"
        buttonTextColor="#FFFFFF"
        padding={isDesktop ? '24px' : '18px'}
        gap="8px"
        radius="20px"
        titleFont={{
          fontSize: isDesktop ? '42px' : '28px',
          fontWeight: 500,
          letterSpacing: '-0.035em',
          lineHeight: '1.08em',
        }}
        stripFont={{
          fontSize: isDesktop ? '18px' : '16px',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          lineHeight: '1em',
        }}
        bodyFont={{
          fontSize: isDesktop ? '15px' : '14.5px',
          fontWeight: 400,
          letterSpacing: '-0.005em',
          lineHeight: '1.5em',
        }}
        labelFont={{
          fontSize: '11.5px',
          fontWeight: 500,
          letterSpacing: '0.02em',
          lineHeight: '1em',
        }}
        style={isDesktop ? { width: '100%', height: '100%' } : { width: '100%' }}
      />
    </div>
  );
}
