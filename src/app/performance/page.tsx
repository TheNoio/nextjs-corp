import performanceImg from 'public/backgrouds/performance.jpg';
import Hero from '@/components/hero/hero';

export default function PerformancePage() {
  return (
    <Hero
      imgData={performanceImg}
      imgAlt="welding"
      title="We serve high performance applications"
    />
  );
}
