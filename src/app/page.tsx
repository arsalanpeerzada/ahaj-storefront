import HeroSection from './components/home/HeroSection';
import BrandPromise from './components/home/BrandPromise';
import FeaturedProducts from './components/home/FeaturedProducts';
import CategoryShowcase from './components/home/CategoryShowcase';
import BrandStory from './components/home/BrandStory';
import Testimonials from './components/home/Testimonials';

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandPromise />
      <FeaturedProducts />
      <CategoryShowcase />
      <BrandStory />
      <Testimonials />
    </>
  );
}
