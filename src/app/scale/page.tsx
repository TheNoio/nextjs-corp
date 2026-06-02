import scaleImg from 'public/backgrouds/scale.jpg';
import Hero from '@/components/hero/hero';

export default function ScalePage() {
  return (
    <Hero
      imgData={scaleImg}
      imgAlt="steel factory"
      title="Scale your app to infinity."
    />
  );
}
