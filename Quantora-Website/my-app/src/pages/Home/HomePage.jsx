import ContactInfo from '../../components/ContactInfo/ContactInfo';
import HeroSection from '../../components/HeroSection/HeroSection';
import MetricsDashboard from '../../components/MetricsDashboard/MetricsDashboard';
import ServiceFlow from '../../components/ServiceFlow/ServiceFlow';
import ServicePlans from '../../components/ServicePlans/ServicePlans';
const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <ServicePlans />
      <ContactInfo />
      <ServiceFlow />
      <MetricsDashboard />
    </main>
  );
};

export default HomePage;