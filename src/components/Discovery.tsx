import { questions } from '@/data/questions';
import Questions from './Questions';
import StructuredData from './StructuredData';
import { faqSchema } from '@/lib/faq';
import { organizationId } from '@/lib/business-schema';
import { serviceDetails } from '@/data/service-details';

export default function Discovery() {
  return <section className="discovery section" id="questions" aria-labelledby="questions-title">
    <StructuredData data={faqSchema(questions, '/', organizationId)} />
    <div className="discovery-intro"><span className="discovery-label">A little clarity</span><h2 id="questions-title">Before we<br/><em>make a start.</em></h2><p>Social media and creative production for brands in Mumbai and across India.</p><div className="discovery-links"><a href="/services">Explore all services <span aria-hidden="true">↗</span></a><a href="/work">Watch the film library <span aria-hidden="true">↗</span></a></div><ul className="discovery-services" aria-label="Our services">{serviceDetails.map(service => <li key={service.slug}><a href={`/services/${service.slug}`}>{service.name}</a></li>)}</ul></div>
    <Questions items={questions}/>
  </section>;
}
