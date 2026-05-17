import Container from '../ui/Container';
import StatItem from './StatItem';
import { STATS } from '../../data/content';

export default function Stats() {
  return (
    <section id="stats" className="stats-section" aria-labelledby="stats-heading">
      <Container>
        <header className="stats-header reveal">
          <span className="section-label">Impact</span>
          <h2 id="stats-heading" className="section-title">
            Numbers that define us.
          </h2>
        </header>

        <div className="stats-grid stagger" id="statsGrid">
          {STATS.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
