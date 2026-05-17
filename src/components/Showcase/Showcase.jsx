import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../../data/content';

const DELAY_CLASSES = ['', 'reveal-d1', 'reveal-d2', 'reveal-d1', 'reveal-d2'];

export default function Showcase() {
  return (
    <section id="showcase" className="section" aria-labelledby="showcase-heading">
      <Container>
        <header className="showcase-header reveal">
          <div>
            <span className="section-label">Spring / Summer</span>
            <h2 id="showcase-heading" className="section-title">
              Genesis Collection
            </h2>
            <p className="section-desc">
              Five signature pieces. Human vision. Machine craft.
            </p>
          </div>
          <a href="#" className="showcase-link">
            View full lookbook →
          </a>
        </header>

        <div className="showcase-grid stagger-products reveal-scale" id="showcaseGrid">
          {PRODUCTS.map((product, i) => (
            <ProductCard
              key={product.name}
              {...product}
              delayClass={i > 0 ? DELAY_CLASSES[i] : ''}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
