import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import FeatureCard from './FeatureCard';
import { FEATURES } from '../../data/content';

export default function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-heading">
      <Container>
        <SectionHeader
          label="Technology"
          title="Intelligence woven in."
          description="Every stitch is computed. Every silhouette is yours alone."
          titleId="features-heading"
        />

        <div className="features-grid stagger" id="featuresGrid">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.index} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
