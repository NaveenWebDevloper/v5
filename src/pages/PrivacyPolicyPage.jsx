import React from 'react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-orb hero-orb-a"></span>
          <span className="hero-orb hero-orb-b"></span>
        </div>
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Privacy Policy</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Legal &amp; Compliance</p>
          <h1 className="page-hero-title">Privacy <span className="text-accent">Policy</span></h1>
          <p className="page-hero-lead">How V5 Tech Innovations collects, uses, discloses, retains, and protects personal information.</p>
        </div>
      </section>

      <section className="legal-section">
        <div className="container legal-layout">
          <aside className="legal-toc" aria-label="Table of contents">
            <p className="legal-toc-title">On this page</p>
            <ul className="legal-toc-list">
              <li><a href="#intro">1. Introduction</a></li>
              <li><a href="#scope">2. Scope</a></li>
              <li><a href="#collect">3. Information We Collect</a></li>
              <li><a href="#use">4. How We Use Information</a></li>
              <li><a href="#recruitment">5. Recruitment &amp; Candidate Privacy</a></li>
              <li><a href="#disclosure">6. Disclosure of Information</a></li>
              <li><a href="#sale-ads">7. Sale &amp; Targeted Advertising</a></li>
              <li><a href="#cookies">8. Cookies &amp; Technologies</a></li>
              <li><a href="#vcdpa">9. Virginia Consumer Rights</a></li>
              <li><a href="#exercising">10. Exercising Your Rights</a></li>
              <li><a href="#sensitive">11. Sensitive Information</a></li>
              <li><a href="#security">12. Data Security</a></li>
              <li><a href="#retention">13. Data Retention</a></li>
              <li><a href="#transfers">14. International Transfers</a></li>
              <li><a href="#children">15. Children&rsquo;s Privacy</a></li>
              <li><a href="#third-party">16. Third-Party Websites</a></li>
              <li><a href="#changes">17. Changes to Policy</a></li>
              <li><a href="#contact-info">18. Contact Information</a></li>
            </ul>
          </aside>

          <article className="legal-doc">
            <div className="legal-meta-bar">
              <span><strong>Company:</strong> V5 Tech Innovations</span>
              <span><strong>Effective Date:</strong> December 16, 2026</span>
            </div>

            <section className="legal-block" id="intro">
              <h2>1. Introduction</h2>
              <p>V5 Tech Innovations (&ldquo;V5 Tech,&rdquo; &ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy and is committed to protecting personal information.</p>
              <p>This Privacy Policy describes how we collect, use, disclose, retain, and protect personal information in connection with our website, recruitment activities, IT staffing, artificial intelligence services, cybersecurity services, technology consulting, and related business operations.</p>
              <p>We process personal information in accordance with applicable privacy and data protection laws, including the Virginia Consumer Data Protection Act (VCDPA), where applicable.</p>
            </section>

            <section className="legal-block" id="scope">
              <h2>2. Scope of This Privacy Policy</h2>
              <p>This Privacy Policy applies to:</p>
              <ul>
                <li>Website visitors.</li>
                <li>Prospective and existing clients.</li>
                <li>Job applicants and candidates.</li>
                <li>Business partners and vendors.</li>
                <li>Individuals communicating with our organization.</li>
                <li>Users of our technology and consulting services, where applicable.</li>
              </ul>
              <p>Certain services may be subject to separate contractual privacy and confidentiality obligations.</p>
            </section>

            <section className="legal-block" id="collect">
              <h2>3. Information We Collect</h2>
              <p>Depending on your interaction with V5 Tech, we may collect the following categories of information.</p>

              <h3>Personal Information</h3>
              <ul>
                <li>Full name.</li>
                <li>Email address.</li>
                <li>Telephone number.</li>
                <li>Contact information.</li>
                <li>Professional designation.</li>
                <li>Company or organization name.</li>
              </ul>

              <h3>Recruitment and Employment Information</h3>
              <ul>
                <li>Resumes and curriculum vitae.</li>
                <li>Educational qualifications.</li>
                <li>Professional certifications.</li>
                <li>Employment history.</li>
                <li>Technical skills and experience.</li>
                <li>Job preferences and availability.</li>
                <li>Work authorization information, where legally permitted and necessary.</li>
              </ul>

              <h3>Business Information</h3>
              <ul>
                <li>Business contact details.</li>
                <li>Service requirements.</li>
                <li>Project-related information.</li>
                <li>Business communications.</li>
                <li>Contractual and engagement information.</li>
              </ul>

              <h3>Website and Technical Information</h3>
              <p>Where applicable, our website and its service providers may collect:</p>
              <ul>
                <li>Internet Protocol (IP) addresses.</li>
                <li>Browser and device information.</li>
                <li>Website usage information.</li>
                <li>Referral sources.</li>
                <li>Cookies and similar technologies.</li>
              </ul>
            </section>

            <section className="legal-block" id="use">
              <h2>4. How We Use Personal Information</h2>
              <p>We may use personal information for legitimate business purposes, including:</p>
              <ul>
                <li>Responding to business enquiries.</li>
                <li>Providing technology and consulting services.</li>
                <li>Managing recruitment and staffing activities.</li>
                <li>Evaluating candidate qualifications.</li>
                <li>Connecting candidates with relevant employment opportunities.</li>
                <li>Managing client and vendor relationships.</li>
                <li>Improving website functionality and user experience.</li>
                <li>Maintaining information security.</li>
                <li>Preventing fraud and unauthorized activities.</li>
                <li>Complying with legal, regulatory, and contractual obligations.</li>
                <li>Providing relevant business communications, where permitted.</li>
              </ul>
            </section>

            <section className="legal-block" id="recruitment">
              <h2>5. Recruitment and Candidate Privacy</h2>
              <p>V5 Tech may process candidate information for recruitment, staffing, placement, and workforce management purposes.</p>
              <p>Candidate information may be shared with prospective employers, clients, authorized staffing partners, and relevant service providers when necessary for legitimate recruitment activities and subject to applicable legal requirements.</p>
              <p>Candidates may contact V5 Tech to request updates, corrections, or removal of their information, subject to applicable legal, contractual, and record-retention obligations.</p>
            </section>

            <section className="legal-block" id="disclosure">
              <h2>6. Disclosure of Personal Information</h2>
              <p>We may disclose personal information to appropriate third parties, including:</p>
              <ul>
                <li>Clients and prospective employers.</li>
                <li>Authorized recruitment and staffing partners.</li>
                <li>Technology and infrastructure providers.</li>
                <li>Cloud hosting and software service providers.</li>
                <li>Professional and legal advisors.</li>
                <li>Government authorities, where legally required.</li>
                <li>Parties involved in lawful corporate transactions.</li>
              </ul>
              <p>Such disclosures are limited to appropriate business, contractual, or legal purposes.</p>
            </section>

            <section className="legal-block" id="sale-ads">
              <h2>7. Sale of Personal Information and Targeted Advertising</h2>
              <p>Where applicable law provides rights concerning the sale of personal information, targeted advertising, or certain forms of profiling, individuals may exercise those rights by contacting us.</p>
              <p>Any applicable sale or targeted advertising practices and associated opt-out mechanisms will be disclosed in accordance with applicable law.</p>
            </section>

            <section className="legal-block" id="cookies">
              <h2>8. Cookies and Website Technologies</h2>
              <p>Our website may use cookies and similar technologies to support website functionality, security, performance, and analytics.</p>
              <p>Visitors may manage certain cookie preferences through their browser settings or available website privacy controls.</p>
              <p>Disabling certain cookies may affect website functionality.</p>
            </section>

            <section className="legal-block" id="vcdpa">
              <h2>9. Virginia Consumer Privacy Rights</h2>
              <p>Where the Virginia Consumer Data Protection Act applies, eligible Virginia residents may have the right to:</p>
              <ul>
                <li>Confirm whether their personal data is being processed and access that data.</li>
                <li>Correct inaccuracies in their personal data.</li>
                <li>Request deletion of personal data.</li>
                <li>Obtain a portable copy of eligible personal data.</li>
                <li>Opt out of targeted advertising, personal data sales, and certain profiling activities.</li>
                <li>Appeal a decision concerning a privacy rights request.</li>
                <li>Exercise applicable privacy rights without unlawful discrimination.</li>
              </ul>
              <p>These rights are subject to applicable statutory conditions, limitations, and exemptions.</p>
              <p>Information processed in an employment or commercial context may fall outside the scope of the VCDPA.</p>
            </section>

            <section className="legal-block" id="exercising">
              <h2>10. Exercising Your Privacy Rights</h2>
              <p>Individuals may submit privacy-related requests by contacting:</p>
              <p><strong>Email:</strong> <a href="mailto:info@v5tech.ai">info@v5tech.ai</a></p>
              <p>Please include &ldquo;Privacy Rights Request&rdquo; in the subject line and provide sufficient information to identify the nature of your request.</p>
              <p>We may request reasonable information to verify your identity before processing your request.</p>
              <p>Where the VCDPA applies, we will generally respond within 45 days. An additional period of up to 45 days may be permitted when reasonably necessary, with appropriate notice.</p>
              <p>If a request is denied, eligible consumers may submit an appeal by contacting the same email address with the subject line &ldquo;Privacy Rights Appeal.&rdquo;</p>
              <p>Applicable appeals will be addressed within the legally required timeframe. If an appeal is denied under the VCDPA, information about contacting the Virginia Attorney General will be provided.</p>
            </section>

            <section className="legal-block" id="sensitive">
              <h2>11. Sensitive Personal Information</h2>
              <p>Where sensitive personal information is necessary for legitimate business or employment purposes, its collection and processing will be subject to applicable legal requirements.</p>
              <p>Where the VCDPA requires consent for processing sensitive consumer data, such consent will be obtained before processing.</p>
            </section>

            <section className="legal-block" id="security">
              <h2>12. Data Security</h2>
              <p>V5 Tech recognizes the importance of protecting personal information against unauthorized access, disclosure, alteration, misuse, and loss.</p>
              <p>We seek to maintain reasonable administrative, technical, and organizational safeguards appropriate to the nature of the information processed.</p>
              <p>However, no method of electronic transmission or storage can guarantee absolute security.</p>
            </section>

            <section className="legal-block" id="retention">
              <h2>13. Data Retention</h2>
              <p>Personal information is retained for periods reasonably necessary to fulfill the purposes for which it was collected, including:</p>
              <ul>
                <li>Business and service delivery requirements.</li>
                <li>Recruitment and staffing activities.</li>
                <li>Contractual obligations.</li>
                <li>Legal and regulatory requirements.</li>
                <li>Dispute resolution.</li>
                <li>Security and fraud prevention.</li>
              </ul>
              <p>Information may be deleted, anonymized, or otherwise securely disposed of when it is no longer required, subject to applicable obligations.</p>
            </section>

            <section className="legal-block" id="transfers">
              <h2>14. International Data Transfers</h2>
              <p>As part of our business operations, personal information may be processed in the United States, India, or other jurisdictions where authorized personnel, business partners, or service providers operate.</p>
              <p>Where applicable, international transfers will be subject to appropriate legal, contractual, and data protection requirements.</p>
            </section>

            <section className="legal-block" id="children">
              <h2>15. Children&rsquo;s Privacy</h2>
              <p>Our website and professional services are intended for business and professional audiences and are not directed toward children under the age of 13.</p>
              <p>If we become aware that personal information has been collected from a child in violation of applicable law, appropriate steps will be taken to address the information.</p>
            </section>

            <section className="legal-block" id="third-party">
              <h2>16. Third-Party Websites</h2>
              <p>Our website may contain links to external websites, platforms, and services.</p>
              <p>V5 Tech is not responsible for the privacy practices or content of independently operated third-party websites. Visitors are encouraged to review the privacy policies of those websites.</p>
            </section>

            <section className="legal-block" id="changes">
              <h2>17. Changes to This Privacy Policy</h2>
              <p>We may update this Privacy Policy periodically to reflect changes in business operations, technology, legal requirements, or privacy practices.</p>
              <p>The revised policy will be published on our website with an updated effective date.</p>
            </section>

            <section className="legal-block" id="contact-info">
              <h2>18. Contact Information</h2>
              <p>For questions, concerns, or requests regarding this Privacy Policy or the handling of personal information, please contact:</p>
              <p>
                <strong>V5 Tech Innovations</strong><br />
                Virginia, United States<br />
                <strong>Email:</strong> <a href="mailto:info@v5tech.ai">info@v5tech.ai</a><br />
                <strong>Website:</strong> <a href="https://www.v5tech.ai" target="_blank" rel="noopener noreferrer">www.v5tech.ai</a>
              </p>
              <p>&copy; 2026 V5 Tech Innovations. All Rights Reserved.</p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
