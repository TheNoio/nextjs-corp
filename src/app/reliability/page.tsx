import reliabilityImg from 'public/backgrouds/reliability.jpg';
import Hero from '@/components/hero/hero';

export default function ReliabilityPage() {
  return (
    <Hero
      imgData={reliabilityImg}
      imgAlt="welding"
      title="Super high reliability hosting"
    />
  );
}
