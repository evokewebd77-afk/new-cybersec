import { useState } from 'react'
import heroImage from '../assets/training.png'
import Icon from '../components/Icon'
import {
  CheckList,
  CompareSection,
  CtaBanner,
  NoteSection,
  SectionHeader,
  ServiceContact,
  ServiceFaq,
  ServiceHero,
  WhySection,
  usePageMeta,
} from './ServiceShared'

const programmeAIncluded = [
  'Two months of structured cybersecurity training.',
  'Specialisation in your selected cybersecurity domain (VAPT or GRC).',
  'Fundamentals and advanced concepts according to the selected track.',
  'Practical exercises and guided assignments.',
  'Introduction to industry-standard tools.',
  'Understanding of cybersecurity frameworks and methodologies.',
  'Training sessions and professional guidance.',
  'Knowledge assessments and practical evaluations.',
  'Training completion certificate, subject to successful completion.',
]

const programmeAWho = [
  'Students who want to explore cybersecurity.',
  'Freshers looking for technical training.',
  'Candidates interested in ethical hacking or information security.',
  'Students who want to understand industry practices before entering the job market.',
]

const programmeBPhase1 = [
  'Cybersecurity fundamentals.',
  'Domain-specific concepts and methodologies.',
  'Relevant security tools and technologies.',
  'Practical exercises and assignments.',
  'Industry standards and security frameworks.',
  'Technical documentation and reporting.',
]

const programmeBPhase2 = [
  'Practical security testing activities.',
  'Vulnerability identification and analysis.',
  'Security documentation and report preparation.',
  'Risk assessment and compliance activities.',
  'Professional workflows and team collaboration.',
  'Case studies and practical problem-solving.',
]

const programmeBIncluded = [
  'Two months of structured technical training.',
  'Four months of supervised internship.',
  'Domain-specific practical assignments.',
  'Hands-on learning with relevant tools.',
  'Guidance and mentorship from experienced professionals.',
  'Practical knowledge assessments.',
  'Exposure to industry standards and methodologies.',
  'Internship completion certificate, subject to successful completion and applicable assessment requirements.',
]

const programmeBWho = [
  'Students who want extended practical exposure.',
  'Fresh graduates planning a career in cybersecurity.',
  'Candidates who want to understand professional security workflows.',
  'Individuals interested in developing technical and documentation skills.',
]

const programmeHighlights = [
  '2-month training and 6-month training + internship tracks',
  'Specialise in VAPT or GRC',
  'Hands-on learning with industry-standard tools',
  'Completion certificate on successful assessment',
]

const programmeAtAGlance = [
  'Programme A: 2-Month Training — ₹30,000',
  'Programme B: 6-Month Training + Internship — ₹60,000',
  'Specialisations: VAPT and GRC',
  'Certificate on successful completion',
]

const idealFor = [
  { icon: 'search', title: 'Students exploring cybersecurity' },
  { icon: 'monitor', title: 'Freshers looking for technical training' },
  { icon: 'trophy', title: 'Fresh graduates planning a cybersecurity career' },
  { icon: 'key', title: 'Candidates interested in ethical hacking' },
  { icon: 'scale', title: 'Aspiring GRC and compliance professionals' },
  { icon: 'document', title: 'Individuals developing technical and documentation skills' },
]

const vaptModules = [
  {
    title: '1. Cybersecurity Fundamentals',
    items: [
      'Introduction to cybersecurity and ethical hacking.',
      'Understanding networks, IP addresses, ports and protocols.',
      'Linux fundamentals and command-line operations.',
      'Basic web technologies: HTTP, HTTPS, HTML and JavaScript.',
    ],
  },
  {
    title: '2. Vulnerability Assessment',
    items: [
      'Understanding vulnerabilities and security risks.',
      'Vulnerability scanning and analysis.',
      'Understanding CVE, CWE and CVSS.',
      'Identifying common security misconfigurations.',
    ],
  },
  {
    title: '3. Web Application Security',
    items: [
      'OWASP Top 10 security risks.',
      'SQL Injection fundamentals.',
      'Cross-Site Scripting (XSS).',
      'Broken Access Control.',
      'Authentication and session management issues.',
      'Security misconfigurations.',
      'File upload and input validation testing.',
    ],
  },
  {
    title: '4. Practical Tools',
    items: [
      'Burp Suite.',
      'OWASP ZAP.',
      'Nmap.',
      'Nikto.',
      'Linux security utilities.',
      'Browser developer tools.',
    ],
  },
  {
    title: '5. Reporting & Documentation',
    items: [
      'Vulnerability reproduction steps.',
      'Proof of Concept (PoC) preparation.',
      'Risk and severity assessment.',
      'CVSS-based vulnerability scoring.',
      'Remediation recommendations.',
      'Professional VAPT report preparation.',
    ],
  },
]

const grcModules = [
  {
    title: '1. Information Security Fundamentals',
    items: [
      'Introduction to Information Security.',
      'Confidentiality, Integrity and Availability (CIA Triad).',
      'Information Security Management Systems (ISMS).',
      'Understanding security policies and procedures.',
    ],
  },
  {
    title: '2. ISO/IEC 27001',
    items: [
      'Introduction to ISO/IEC 27001.',
      'Understanding ISMS requirements.',
      'ISO 27001 clauses 4–10.',
      'Annex A security controls.',
      'Understanding the Statement of Applicability (SoA).',
    ],
  },
  {
    title: '3. Risk Management',
    items: [
      'Asset identification and inventory.',
      'Threat and vulnerability identification.',
      'Risk assessment and evaluation.',
      'Risk treatment plans.',
      'Risk registers and risk ownership.',
    ],
  },
  {
    title: '4. Security Documentation',
    items: [
      'Information Security Policy.',
      'Access Control Policy.',
      'Password Policy.',
      'Incident Management Policy.',
      'Business Continuity Policy.',
      'Asset Management Procedures.',
      'Acceptable Use Policy.',
    ],
  },
  {
    title: '5. Audit & Compliance',
    items: [
      'Internal audit fundamentals.',
      'Gap assessment.',
      'Evidence collection.',
      'Control implementation.',
      'Audit observations and corrective actions.',
      'Compliance documentation.',
    ],
  },
]

const specialisations = {
  vapt: {
    badge: 'A. VAPT',
    icon: 'key',
    title: 'Vulnerability Assessment & Penetration Testing',
    tagline: 'Learn Ethical Hacking and Application Security Testing',
    intro:
      'VAPT focuses on identifying security vulnerabilities in websites, web applications, networks and other digital systems. As a VAPT trainee, you will learn how to assess security, identify weaknesses, understand their impact and prepare professional security reports.',
    modules: vaptModules,
    outcome:
      'You will understand how to conduct authorised security assessments, identify vulnerabilities, validate findings and communicate security risks through structured reports.',
  },
  grc: {
    badge: 'B. GRC',
    icon: 'scale',
    title: 'Governance, Risk & Compliance',
    tagline: 'Learn How Organisations Manage Information Security',
    intro:
      'GRC focuses on how organisations manage information security and meet recognised standards and regulatory requirements. As a GRC trainee, you will learn how to develop security documentation, assess risks, manage assets and understand compliance requirements.',
    modules: grcModules,
    outcome:
      'You will understand how organisations establish and maintain an information security management system, manage security risks, prepare policies and support internal and external audits.',
  },
}

const roadmap = [
  { title: 'Month 1 — Fundamentals', desc: 'Cybersecurity basics and domain introduction.' },
  { title: 'Month 2 — Technical Training', desc: 'Tools, methodologies and practical exercises.' },
  { title: 'Month 3 — Internship Phase', desc: 'Guided assignments and practical tasks.' },
  { title: 'Month 4 — Practical Exposure', desc: 'Domain-specific activities and documentation.' },
  { title: 'Month 5 — Advanced Practice', desc: 'Case studies and technical problem-solving.' },
  { title: 'Month 6 — Final Evaluation', desc: 'Practical assessment and final reporting.' },
]

const whyChoose = [
  { title: 'Learn From Practitioners', desc: 'Learn from professionals working in cybersecurity on real assessment engagements.' },
  { title: 'Practical Methodologies', desc: 'Understand practical security assessment methodologies used in the industry.' },
  { title: 'Technical & Analytical Skills', desc: 'Develop technical and analytical skills through guided practical assignments.' },
  { title: 'Industry-Relevant Tools', desc: 'Learn industry-relevant tools and technologies used in security testing.' },
  { title: 'Standards & Frameworks', desc: 'Understand recognised security standards and frameworks such as OWASP and ISO/IEC 27001.' },
  { title: 'Documentation & Reporting', desc: 'Improve technical documentation and reporting skills valued by employers.' },
  { title: 'Professional Workflows', desc: 'Gain exposure to professional cybersecurity workflows and team collaboration.' },
  { title: 'Confidence Through Practice', desc: 'Develop confidence through practical assignments, case studies and evaluations.' },
]

const educationBackground = [
  'BCA / MCA',
  'B.Tech / M.Tech',
  'B.Sc IT / M.Sc IT',
  'B.Sc Computer Science',
  'Diploma in Computer Science or IT',
  'Other relevant technical or computer-related courses',
]

const basicRequirements = [
  'Basic computer knowledge.',
  'Interest in cybersecurity and information technology.',
  'Willingness to learn new tools and technologies.',
  'Basic understanding of networking is beneficial.',
  'Good analytical and problem-solving skills.',
  'Commitment to completing the selected programme.',
]

const faqs = [
  {
    q: 'Q1. Do I need prior cybersecurity experience?',
    a: 'No. The programme is designed for beginners as well as candidates with basic technical knowledge.',
  },
  {
    q: 'Q2. Can a non-technical student apply?',
    a: 'Candidates from other educational backgrounds may apply if they have basic computer knowledge and a genuine interest in cybersecurity. Selection depends on the programme requirements.',
  },
  {
    q: 'Q3. What is the difference between the two programmes?',
    a: 'The two-month programme focuses on structured training. The six-month programme includes two months of training and four additional months of supervised internship experience.',
  },
  {
    q: 'Q4. Can I choose my preferred domain?',
    a: 'Yes. You can select your preferred specialisation from VAPT and GRC, subject to availability.',
  },
  {
    q: 'Q5. Will I get practical experience?',
    a: 'Yes. Practical exercises and assignments are part of the training. The six-month programme additionally provides an extended supervised internship phase.',
  },
  {
    q: 'Q6. Will I receive a certificate?',
    a: 'Eligible candidates who successfully complete the applicable programme requirements will receive a completion certificate.',
  },
  {
    q: 'Q7. Does the programme guarantee a job?',
    a: 'No. The programme is designed to provide training and practical exposure. Employment opportunities depend on individual skills, performance and employer requirements.',
  },
  {
    q: 'Q8. What tools will I learn?',
    a: 'Tools depend on your selected domain. Examples include Burp Suite, Nmap, and OWASP ZAP, along with ISO/IEC 27001 and ISMS documentation frameworks.',
  },
]

const inquiryOptions = [
  'Cybersecurity Training (2 Months)',
  'Cybersecurity Training + Internship (6 Months)',
  'VAPT Specialisation',
  'GRC Specialisation',
  'Other',
]

export default function TrainingPage() {
  const [programmeBExpanded, setProgrammeBExpanded] = useState(false)
  const [activeSpec, setActiveSpec] = useState('vapt')
  const activeSpecialisation = specialisations[activeSpec]

  usePageMeta(
    'Cybersecurity Training & Internship Programme | ITC India CyberSec',
    'ITC India offers a 2-month cybersecurity professional training and a 6-month training with supervised internship, with specialisations in VAPT and GRC for students and fresh graduates.',
  )

  return (
    <main className="svc-page training-page">
      <ServiceHero
        eyebrow="Cybersecurity Training & Internship Programme"
        title="Turn Your Interest in Cybersecurity into"
        highlight="Practical Skills"
        quote="Learn the fundamentals. Develop practical skills. Understand real-world cybersecurity."
        text="Cybersecurity is one of the most important fields in today's digital world. Every organisation needs professionals who can protect websites, applications, networks, business information and digital infrastructure. At ITC India, we offer structured cybersecurity training and internship programmes designed for students, fresh graduates and aspiring cybersecurity professionals who want to build a career in this industry."
        primaryCta="Apply for the Programme"
        secondaryCta="Talk to Our Team"
        image={heroImage}
      />

      <section className="section-padding svc-bg-white">
        <div className="container">
          <SectionHeader
            label="Why Training Matters"
            title="More Than Just"
            highlight="Theoretical Knowledge"
            subtitle="Our programmes focus on security concepts, industry standards, cybersecurity tools, practical assignments and exposure to professional security processes."
          />
          <div className="training-glance-grid">
            <div className="svc-intro-card training-glance-card">
              <span className="training-glance-clip" aria-hidden="true"></span>
              <span className="training-glance-kicker">At a glance</span>
              <h3 className="svc-glance-title">Programme Highlights</h3>
              <CheckList items={programmeHighlights} />
            </div>
            <div className="svc-intro-card training-glance-card">
              <span className="training-glance-clip" aria-hidden="true"></span>
              <span className="training-glance-kicker">Fees &amp; Tracks</span>
              <h3 className="svc-glance-title">Programme at a Glance</h3>
              <CheckList items={programmeAtAGlance} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding svc-bg-soft">
        <div className="container">
          <SectionHeader
            label="Step 1"
            title="Choose Your"
            highlight="Programme"
            subtitle="We offer two learning programmes based on your learning requirements and career goals."
          />

          <div className="training-programme-grid">
            <article className="training-programme-card">
              <div className="training-card-top">
                <span className="training-card-icon"><Icon name="monitor" /></span>
                <span className="training-badge">Programme A</span>
              </div>
              <h3>2-Month Cybersecurity Professional Training</h3>
              <div className="training-meta">
                <span className="training-meta-fee">₹30,000</span>
                <span className="training-meta-duration">Duration: 2 Months</span>
              </div>
              <p className="training-lead">
                A structured two-month training programme for students and freshers who want to develop a strong foundation in cybersecurity. This programme focuses on understanding cybersecurity concepts, learning relevant tools, performing guided practical exercises and developing domain-specific knowledge.
              </p>

              <h4 className="training-subhead">What is included?</h4>
              <CheckList items={programmeAIncluded} />

              <h4 className="training-subhead">Who should choose this programme?</h4>
              <CheckList items={programmeAWho} />

              <a href="#svc-contact" className="btn btn-orange training-card-cta">Apply for Programme A →</a>
            </article>

            <article className="training-programme-card training-programme-featured">
              <span className="training-ribbon">Most Popular</span>
              <div className="training-card-top">
                <span className="training-card-icon"><Icon name="rocket" /></span>
                <span className="training-badge">Programme B</span>
              </div>
              <h3>6-Month Cybersecurity Training &amp; Internship</h3>
              <div className="training-meta">
                <span className="training-meta-fee">₹60,000</span>
                <span className="training-meta-duration">6 Months (2 Training + 4 Internship)</span>
              </div>
              <p className="training-lead">
                A comprehensive six-month programme combining technical training with practical internship experience. This programme is designed for candidates who want to develop their cybersecurity knowledge and gain extended exposure to professional security activities.
              </p>

              <div className="training-phase">
                <h4 className="training-subhead">Phase 1 — Technical Training (First 2 Months)</h4>
                <CheckList items={programmeBPhase1} />
              </div>

              <div className="training-phase">
                <h4 className="training-subhead">Phase 2 — Practical Internship (Next 4 Months)</h4>
                <CheckList items={programmeBPhase2} />
              </div>

              <div className="training-card-actions">
                <a href="#svc-contact" className="btn btn-orange training-card-cta">Apply for Programme B →</a>
                <button
                  type="button"
                  className="training-read-more"
                  aria-expanded={programmeBExpanded}
                  aria-controls="programme-b-details"
                  onClick={() => setProgrammeBExpanded((prev) => !prev)}
                >
                  {programmeBExpanded ? 'Read Less ↑' : 'Read More ↓'}
                </button>
              </div>

              <div
                id="programme-b-details"
                className={`training-programme-details ${programmeBExpanded ? 'is-open' : ''}`}
              >
                <h4 className="training-subhead">What is included?</h4>
                <CheckList items={programmeBIncluded} />

                <h4 className="training-subhead">Who should choose this programme?</h4>
                <CheckList items={programmeBWho} />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-padding training-spec-section">
        <div className="container">
          <div className="training-spec-head training-spec-head--editorial">
            <div className="training-spec-step-row">
              <span className="training-spec-step-num">02</span>
              <span className="training-spec-step-label">Step Two</span>
            </div>
            <h2 className="training-spec-title">
              Choose Your <span className="training-spec-title-gradient">Cybersecurity Specialisation</span>
            </h2>
            <div className="training-spec-divider" aria-hidden="true" />
            <p className="training-spec-subtitle">
              You can select one of the following two domains according to your interests and career goals.
            </p>
          </div>

          <div className="training-spec-layout">
            <div className="training-spec-rail" role="tablist" aria-label="Cybersecurity specialisations">
              {Object.entries(specialisations).map(([key, spec]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  id={`training-spec-tab-${key}`}
                  data-spec={key}
                  aria-selected={activeSpec === key}
                  aria-controls="training-spec-panel"
                  className={`training-spec-option ${activeSpec === key ? 'is-active' : ''}`}
                  onClick={() => setActiveSpec(key)}
                >
                  <span className="training-spec-option-icon"><Icon name={spec.icon} /></span>
                  <span className="training-spec-option-text">
                    <span className="training-spec-option-badge">{spec.badge}</span>
                    <span className="training-spec-option-title">{spec.title}</span>
                    <span className="training-spec-option-hint">{spec.tagline}</span>
                  </span>
                  <span className="training-spec-option-arrow" aria-hidden="true">→</span>
                </button>
              ))}

              <div className="training-spec-rail-note">
                <Icon name="badge" />
                <span>Choose the domain that matches your career goals. You can discuss the right fit with our team.</span>
              </div>
            </div>

            <div
              key={activeSpec}
              className="training-spec-content"
              data-spec={activeSpec}
              id="training-spec-panel"
              role="tabpanel"
              aria-labelledby={`training-spec-tab-${activeSpec}`}
            >
              <div className="training-spec-hero">
                <div className="training-spec-content-head">
                  <span className="training-spec-content-icon"><Icon name={activeSpecialisation.icon} /></span>
                  <div>
                    <span className="training-spec-content-kicker">{activeSpecialisation.badge}</span>
                    <h3>{activeSpecialisation.title}</h3>
                    <p className="training-spec-content-tagline">{activeSpecialisation.tagline}</p>
                  </div>
                </div>
              </div>

              <div className="training-spec-body">
                <p className="training-spec-content-intro">{activeSpecialisation.intro}</p>

                <div className="training-spec-modules-head">
                  <span>Curriculum</span>
                  <span className="training-spec-modules-count">{activeSpecialisation.modules.length} Modules</span>
                </div>

                <div className="training-module-grid">
                  {activeSpecialisation.modules.map((module, index) => (
                    <div className="training-module" key={module.title}>
                      <span className="training-module-num">{String(index + 1).padStart(2, '0')}</span>
                      <h4>{module.title.replace(/^\d+\.\s*/, '')}</h4>
                      <CheckList items={module.items} />
                    </div>
                  ))}
                </div>

                <div className="training-outcome">
                  <strong>Practical Learning Outcome:</strong> {activeSpecialisation.outcome}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding training-roadmap">
        <div className="container">
          <SectionHeader
            label="Step 3"
            title="Six-Month Learning"
            highlight="Roadmap"
            subtitle="The six-month programme is designed to gradually take candidates from basic concepts to supervised practical activities."
          />

          <ol className="training-timeline">
            {roadmap.map((step, index) => {
              const [month, ...rest] = step.title.split(' — ')
              const focus = rest.join(' — ') || step.title
              return (
                <li className="training-timeline-item" key={step.title}>
                  <span className="training-timeline-node">{String(index + 1).padStart(2, '0')}</span>
                  <div className="training-timeline-card">
                    <span className="training-timeline-month">{month}</span>
                    <h3>{focus}</h3>
                    <p>{step.desc}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <NoteSection>
        Note: The actual learning activities will depend on the selected specialisation and the assigned training schedule.
      </NoteSection>

      <section className="section-padding svc-bg-white">
        <div className="container">
          <SectionHeader
            label="Why ITC India"
            title="Why Choose"
            highlight="ITC India?"
            subtitle="Our focus is on helping aspiring professionals understand how cybersecurity works in an organisational environment."
          />
          <div className="svc-intro-card">
            <p>
              At ITC India, our focus is on helping aspiring professionals understand how cybersecurity works in an organisational environment. Our Cybersecurity Division works across different areas of security assessment, testing and information security.
            </p>
            <p>
              Our objective is to help candidates build a strong foundation and better understand the expectations of the cybersecurity industry.
            </p>
          </div>
        </div>
      </section>

      <WhySection items={whyChoose} />

      <section className="section-padding svc-bg-soft">
        <div className="container">
          <SectionHeader
            label="Eligibility"
            title="Who Can"
            highlight="Apply?"
            subtitle="Our programmes are open to students, fresh graduates and individuals interested in starting their careers in cybersecurity."
          />
          <div className="svc-card-grid">
            <article className="svc-card">
              <div className="svc-card-head">
                <span className="svc-card-number">01</span>
              </div>
              <h3>Educational Background</h3>
              <p>Candidates pursuing or having completed the following courses can apply:</p>
              <CheckList items={educationBackground} />
            </article>
            <article className="svc-card">
              <div className="svc-card-head">
                <span className="svc-card-number">02</span>
              </div>
              <h3>Basic Requirements</h3>
              <p>No previous professional cybersecurity experience is mandatory.</p>
              <CheckList items={basicRequirements} />
            </article>
          </div>
        </div>
      </section>

      <CompareSection
        label="Step 4"
        title="Programme Comparison"
        highlight="& Fees"
        subtitle="Both programmes offer domain-specific learning in VAPT and GRC."
        columns={['Professional Training', 'Training + Internship']}
        rows={[
          { feature: 'Duration', a: '2 Months', b: '6 Months (2 Months Training + 4 Months Supervised Internship)' },
          { feature: 'Programme Fee', a: '₹30,000', b: '₹60,000' },
          { feature: 'Technical Training', a: '2 months of structured cybersecurity training', b: '2 months of structured technical training' },
          { feature: 'Supervised Internship', a: 'Not included', b: '4 months of supervised internship' },
          { feature: 'Specialisation', a: 'VAPT or GRC', b: 'VAPT or GRC' },
          { feature: 'Certificate', a: 'Training completion certificate', b: 'Internship completion certificate' },
        ]}
        callout="The six-month programme includes two months of training followed by four months of supervised internship activities."
      />

      <section className="section-padding svc-bg-white">
        <div className="container">
          <SectionHeader
            label="Completion"
            title="Certificates & Programme"
            highlight="Completion"
            subtitle="Certificates recognise programme completion and do not represent a guaranteed job placement or independent professional certification."
          />
          <div className="svc-prose-card">
            <p>
              Candidates who successfully complete the applicable programme requirements and assessments will receive the relevant completion certificate.
            </p>
            <p>
              For the six-month programme, internship completion will be based on attendance, participation, assigned work and successful completion of the programme requirements.
            </p>
            <p>
              <strong>Certificates recognise programme completion and do not represent a guaranteed job placement or independent professional certification.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding training-audience">
        <div className="container">
          <SectionHeader
            label="Ideal For"
            title="Who Should"
            highlight="Join?"
            subtitle="Our programmes are open to students, fresh graduates and individuals interested in starting their careers in cybersecurity."
          />

          <div className="training-audience-grid">
            {idealFor.map((item) => (
              <article className="training-audience-card" key={item.title}>
                <span className="training-audience-icon"><Icon name={item.icon} /></span>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>

          <div className="training-audience-callout">
            <Icon name="star" className="training-audience-callout-icon" />
            <span>No previous professional cybersecurity experience is mandatory — commitment to complete the selected programme is what matters most.</span>
          </div>
        </div>
      </section>

      <ServiceFaq
        title="Training Programme"
        highlight="FAQs"
        subtitle="Quick answers on eligibility, programme differences, domains, practical experience and certificates."
        faqs={faqs}
      />

      <CtaBanner
        title="Your Cybersecurity Journey"
        highlight="Starts Here"
        text="Whether you want to become an Ethical Hacker, Security Analyst, or GRC Professional, ITC India's Cybersecurity Training & Internship Programme can help you take the first step."
        primaryCta="Apply Now"
        secondaryCta="Talk to Our Team"
      />

      <ServiceContact
        defaultInquiry="Cybersecurity Training (2 Months)"
        inquiryOptions={inquiryOptions}
        heading="Apply for the Cybersecurity Programme"
        extraFields={[
          {
            id: 'svcTrainingProgramme',
            label: 'Preferred Programme',
            type: 'select',
            required: true,
            options: [
              'Programme A — 2-Month Cybersecurity Professional Training (₹30,000)',
              'Programme B — 6-Month Training & Internship (₹60,000)',
              'Not sure yet',
            ],
          },
          {
            id: 'svcTrainingDomain',
            label: 'Preferred Specialisation',
            type: 'select',
            required: true,
            options: ['VAPT — Vulnerability Assessment & Penetration Testing', 'GRC — Governance, Risk & Compliance', 'Not sure yet'],
          },
        ]}
        messageLabel="Your Requirements"
        messagePlaceholder="Tell us about your educational background, preferred programme and any specific questions..."
      />

      <NoteSection>
        Institute of Training &amp; Certification India Pvt. Ltd. (ITC India) — Cybersecurity Division. Submit your application and our team will contact you with further programme details. Websites: https://cybersec.itcindia.org | https://itcindia.org
      </NoteSection>
    </main>
  )
}
