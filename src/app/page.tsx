import Hero from '@/components/hero/hero';
import homeImg from 'public/backgrouds/home.jpg'

export default function Home() {
  return (
    <Hero
      imgData={homeImg}
      imgAlt="car factory"
      title="Professional Cloud Hosting"
    />
  );
}
