import React from 'react';
import { Link } from 'react-router-dom';

export default function TermsOfUsePage() {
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
            <span>Terms of Use</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Legal &amp; Compliance</p>
          <h1 className="page-hero-title">Terms of <span className="text-accent">Use</span></h1>
          <p className="page-hero-lead">Terms and conditions governing your access to and use of www.v5tech.ai.</p>
        </div>
      </section>

      <section className="legal-section">
        <div className="container legal-layout">
          <aside className="legal-toc" aria-label="Table of contents">
            <p className="legal-toc-title">On this page</p>
            <ul className="legal-toc-list">
              <li><a href="#acceptance">1. Acceptance</a></li>
              <li><a href="#eligibility">2. Eligibility</a></li>
              <li><a href="#license">3. License</a></li>
              <li><a href="#user-submissions">4. User Submissions</a></li>
              <li><a href="#general-prohibition">5. General Prohibition</a></li>
              <li><a href="#specific-usage">6. Specific Usage &amp; Responsibilities</a></li>
              <li><a href="#account-password">7. Account And Password</a></li>
              <li><a href="#employment">8. Employment</a></li>
              <li><a href="#third-party-links">9. Links To Third Party</a></li>
              <li><a href="#privacy">10. Privacy</a></li>
              <li><a href="#indemnification">11. Indemnification</a></li>
              <li><a href="#disclaimer">12. Disclaimer</a></li>
              <li><a href="#liability">13. Liability &amp; Limitations</a></li>
              <li><a href="#termination">14. Termination</a></li>
              <li><a href="#general">15. General</a></li>
            </ul>
          </aside>

          <article className="legal-doc">
            <div className="legal-meta-bar">
              <span><strong>Site:</strong> www.v5tech.ai</span>
              <span><strong>Company:</strong> V5tech &amp; Subsidiaries</span>
            </div>

            <section className="legal-block" id="acceptance">
              <h2>Acceptance</h2>
              <p>Welcome to www.v5tech.ai (the &ldquo;Site&rdquo;). This page (&ldquo;Notice&rdquo;) states the terms and conditions of the Site. Please review this Notice carefully.</p>
              <p>By accessing, browsing, or using the Site (&ldquo;Use&rdquo;), all users and viewers (&ldquo;You,&rdquo; &ldquo;you,&rdquo; &ldquo;User,&rdquo; or &ldquo;user&rdquo;) acknowledge acceptance of the terms and conditions listed in this Notice. If you do not accept the terms and conditions listed in this Notice, please do not use the Site.</p>
              <p>V5tech and its subsidiaries reserve the right to update this Notice from time to time in its sole discretion. You should review this Notice periodically for updates and changes.</p>
            </section>

            <section className="legal-block" id="eligibility">
              <h2>Eligibility</h2>
              <p>The Site and any related services are available to you, provided that you can form legally binding agreements under applicable law. The Site is not available to minors. If you are a minor, please do not use the Site.</p>
            </section>

            <section className="legal-block" id="license">
              <h2>License</h2>
              <p>3. License V5TECH grants you a limited, non-exclusive, non-transferable, non-assignable, revocable license to view and temporarily download a copy of the materials displayed on the Site solely for your personal and non-commercial use for yourself or within your organization. All materials displayed or made available on the Site, including, but not limited to, graphics, documents, text, images, sound, video, audio, artwork, software, and HTML code (collectively, the &ldquo;Material&rdquo;) are exclusive property of V5TECH or its content suppliers. The Materials are protected by U.S. and international copyright laws and any other applicable intellectual property rules, regulations, and laws. Except as expressly permitted herein, you shall not (i) use, copy, modify, display, delete, distribute, download, store, reproduce, transmit, publish, sell, re-sell, adapt, reverse engineer, or create derivative works of the Material, or (ii) use the Material on other web sites or any media, e.g., networking environment, without V5TECH&rsquo;s prior written consent. All trademarks, service marks, and logos (the &ldquo;Marks&rdquo;) displayed on the Site are exclusive property of V5TECH and their respective owners. You shall not use the Marks in any manner without V5TECH&rsquo;s and their respective owners&rsquo; prior written consent.</p>
            </section>

            <section className="legal-block" id="user-submissions">
              <h2>User Submissions</h2>
              <p>The Site provides a forum for you to obtain employment and career information. By submitting or entering your information to the Site (&ldquo;Submitted Material&rdquo;), you agree that you grant V5TECH a perpetual, non-exclusive, irrevocable, royalty free, worldwide license and right, but not the obligation, to use, copy, modify, display, distribute, download, store, reproduce, transmit, publish, transfer, adapt, create derivative works in any manner, in entirety or a portion of, of your Submitted Material, and by any means, forever and worldwide. You acknowledge and accept that V5TECH is only a passive forum for users to obtain employment and career information. V5TECH does not screen or monitor any Submitted Materials. V5TECH, therefore, makes no representation regarding the reliability, accuracy, completeness, validity, or truthfulness of any Submitted Materials. V5TECH reserves the right, in its sole discretion, to delete, remove, refuse to display, or block any Submitted Materials that V5TECH considers to be unacceptable. In the event V5TECH receives notification regarding any unacceptable Submitted Materials, V5TECH may investigate such materials, in its sole discretion. You acknowledge and agree that V5TECH may retain copies of your Submitted Materials and disclose your Submitted Materials to a third party if V5TECH believes that it is necessary to: (i) protect the integrity of the Site; (ii) protect rights of V5TECH; (iii) comply with any court order; (iv) comply with any legal proceedings; (v) assert V5TECH&rsquo;s claim under this Notice; and (vi) satisfy any claims regarding violations of third party&rsquo;s rights.</p>
            </section>

            <section className="legal-block" id="general-prohibition">
              <h2>General Prohibition</h2>
              <p>In connection with your use, you agree NOT to: violate any local, state, and federal rules, regulations and statutes, including, but not limited to, U.S. export laws and regulations, anti-discrimination, or equal opportunity employment laws; infringe any intellectual property and privacy rights, including, but not limited to, patent, copyright, trademark, or trade secrets, of any third party; upload, post, transmit, or store any material that: is unlawful, offensive, defamatory, fraudulent, deceptive, misleading, harmful, threatening, harassing, obscene, or objectionable; breaches any of your contractual or confidentiality obligations; disrupts or interferes with the normal operations of the Site, such as posting or transmitting viruses, continuous posting of repetitive materials, or posting abnormally large load; or are not permitted by V5TECH, including, but not limited to, any unauthorized advertising materials, unsolicited promotional materials, &ldquo;junk mail,&rdquo; &ldquo;spam mail,&rdquo; &ldquo;chain letters,&rdquo; pyramid schemes, franchises, distributorship, club membership, sales arrangement, or otherwise unacceptable materials; violate other&rsquo;s privacy rights or personal rights by abusing the Materials, including, but not limited to, harassing or &ldquo;stalking&rdquo; another person, sending unsolicited e-mails, and collecting other&rsquo;s personal information; breach or attempt to breach any security measures of the Site; use any device, process, or mechanism to monitor, retrieve, search, or access, e.g., spider or robot, the Site or any Material without V5TECH&rsquo;s prior written consent; access or attempt to access any account or login of any third party listed on the Site; copy, modify, reproduce, delete, distribute, download, store, transmit, sell, re-sell, publish, reverse engineer, or create derivative works of any Materials, except for materials that have been submitted and owned by you; post or submit any inaccurate, false, or incomplete information, such as your resume, biographical data, or employment information; impersonate any person or entity; forge any header information in any electronic posting or mail; or misrepresent yourself, your affiliation with any third party, or your entity.</p>
            </section>

            <section className="legal-block" id="specific-usage">
              <h2>Specific Usage And Responsibilities</h2>
              <p>In addition to the general responsibilities listed in Section 5, you agree to comply with the following terms. You further agree to: use the Site only for lawful purposes in searching for employment opportunities and career information; provide and maintain complete, correct, up-to-date, and accurate information on your submitted information; post materials for which you have all the necessary rights or licenses; use your own judgment, caution, and common sense in managing job opportunities and information offered by or obtained from the Site; and bear the risks of any reliance or use of any Materials or any information provided by any third party.</p>
            </section>

            <section className="legal-block" id="account-password">
              <h2>Account And Password</h2>
              <p>The Site may present you with opportunities to open an account with the Site. It is your sole responsibility to (a) maintain the confidentiality of your account logon and password; (b) frequently update and revise your password; and (c) promptly notify V5TECH if there is any unauthorized use of your account or any breach of security.</p>
            </section>

            <section className="legal-block" id="employment">
              <h2>Employment</h2>
              <p>You understand and agree that V5TECH (a) does not warrant that you will receive any employment or job offers through the Site; (b) shall not be responsible for any employment offers, employment screenings, employment decisions, and actual employment presented by third parties; (c) does not guarantee the accuracy, completeness, validity, or timeliness of information listed by any third parties; (d) shall not be responsible for any materials posted by third parties, including, but not limited to, job openings and employment listings; and (e) is neither your employer nor your agent in any regard. You shall use your own judgment, caution, and common sense in evaluating any prospective employers and any information provided by any third party.</p>
            </section>

            <section className="legal-block" id="third-party-links">
              <h2>Links To Third Party</h2>
              <p>The Site may have links, such as hyperlinks or buttons, directing access to third party&rsquo;s web sites (&ldquo;Linked Sites&rdquo;). The Linked Sites may not be controlled or monitored by V5TECH. V5TECH shall not be responsible for any materials, information, or content posted on the Linked Sites. The inclusion of the Linked Sites on the Site does not imply any relationship or association between V5TECH and the owner of the Linked Sites or any endorsement or sponsorship by V5TECH of the Linked Sites. V5TECH includes the Linked Sites solely for your convenience. You are solely responsible for your access of the Linked Sites. You shall use your own judgement, caution, and common sense in using the Linked Sites.</p>
            </section>

            <section className="legal-block" id="privacy">
              <h2>Privacy</h2>
              <p>Please read our <Link to="/privacy-policy">Website Privacy Policy</Link> for details regarding how we collect, use, and protect your personal information.</p>
            </section>

            <section className="legal-block" id="indemnification">
              <h2>Indemnification</h2>
              <p>You agree to indemnify, defend, and hold V5TECH, its parents, subsidiaries, affiliates, officers, directors, agents, employees, harmless from any claims or demands of any third party, including, but not limited to, attorneys&rsquo; fees and legal fees, resulting from or arising out of your Use of the Site, your Submitted Materials, or your violation of any terms and conditions of this Notice.</p>
            </section>

            <section className="legal-block" id="disclaimer">
              <h2>Disclaimer</h2>
              <p>YOU ACKNOWLEDGE AND ACCEPT THAT: (A) YOU ASSUME ALL RISKS RELATED TO OR RESULTING FROM YOUR USAGE, VIEWING, OR ACCESS OF THE SITE. THE SITE IS PROVIDED ON AN &ldquo;AS IS&rdquo; AND AN &ldquo;AS AVAILABLE&rdquo; BASIS. (B) V5TECH EXPRESSLY DISCLAIMS ALL WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR WARRANTIES ARISING FROM COURSE OF PERFORMANCE, COURSE OF DEALING OR USAGE. (C) V5TECH EXPRESSLY DISCLAIMS ALL WARRANTIES THAT (I) THE SITE AND ITS MATERIALS WILL BE ERROR-FREE OR VIRUS-FREE; (II) THE SITE WILL BE UNINTERRUPTED AND SECURE; (III) THE SITE WILL BE UNINTERRUPTED AND AVAILABLE AT ALL TIMES; (IV) THE SITE WILL MEET YOUR REQUIREMENTS; AND (V) THE RELIABILITY, ACCURACY, COMPLETENESS, VALIDITY, OR TRUTHFULNESS OF ANY SUBMITTED MATERIALS.</p>
            </section>

            <section className="legal-block" id="liability">
              <h2>Liability And Limitations Of Liability</h2>
              <p>YOU AGREE TO ASSUME ALL RISKS ASSOCIATED WITH, ARISING OUT OF, OR RESULTING FROM YOUR USE OF THE SITE OR ANY SUBMITTED MATERIALS, INCLUDING, BUT NOT LIMITED TO, THE RISKS OF FINANCIAL LOSS, PHYSICAL HARM, PROPERTY DAMAGES, DEALING WITH OTHER USERS OF THE SITE, STRANGERS, MINORS, OR FOREIGN NATIONALS, AND PERSONS ACTING UNDER FALSE PRETENSE. YOU FURTHER AGREE TO RELEASE V5TECH, ITS PARENTS, SUBSIDIARIES, AFFILIATES, OFFICERS, AGENTS, AND EMPLOYEES, HARMLESS FROM ALL CLAIMS, DEMANDS, DAMAGES (DIRECT, INDIRECT, AND CONSEQUENTIAL) OF ANY KIND OR NATURE, KNOWN OR UNKNOWN, ASSOCIATED WITH, ARISING OUT OF, OR RESULTING FROM YOUR USAGE OF THE SITE, YOUR SUBMITTED MATERIALS, ANY TRANSACTIONS RELATED TO OR RESULTING FROM YOUR USE OF THE SITE. TO THE FULLEST EXTENT PERMITTED UNDER THE LAWS OF THE COMMONWEALTH OF VIRGINIA, UNITED STATES OF AMERICA, THIS RELEASE EXTENDS TO ALL CLAIMS, WHETHER KNOWN OR UNKNOWN, FORESEEN OR UNFORESEEN, AT THE TIME OF ACCEPTING THESE TERMS. YOU FURTHER UNDERSTAND AND AGREE THAT IN NO EVENT V5TECH, ITS PARENTS, SUBSIDIARIES, AFFILIATES, OFFICERS, AGENTS, EMPLOYEES, AND SUPPLIERS SHALL BE LIABLE FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL, INCIDENTAL, SPECIAL DAMAGES, OR DAMAGES FOR LOSS OF PROFITS, GOODWILL, REVENUE, DATA, OR USE, INCURRED BY YOU OR ANY THIRD PARTY, WHETHER IN AN ACTION IN CONTRACT, TORT, OR BREACH OR FAILURE OF WARRANTY, EVEN IF V5TECH HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. IN THE EVENT SOME JURISDICTIONS PROHIBIT THE EXCLUSION OF CERTAIN WARRANTIES, THE LIMITATION OF LIABILITY, OR THE DISCLAIMER OF CERTAIN DAMAGES, V5TECH&rsquo;S AGGREGATE LIABILITY FOR ANY DAMAGES SHALL NOT EXCEED U.S. $10.</p>
            </section>

            <section className="legal-block" id="termination">
              <h2>Termination</h2>
              <p>V5TECH has the right, in its sole discretion, to terminate any services of the Site and remove any Materials from the Site. V5TECH may also terminate your access to any part or all of the services provided by V5TECH on the Site at any time, with or without cause or notice, for any reasons. If you want to terminate your account, you may only cease your Use of the Site. V5TECH shall not be responsible for maintaining or returning your Submitted Materials, your account, or your logon and password. You should always maintain a copy of your Submitted Materials.</p>
            </section>

            <section className="legal-block" id="general">
              <h2>General</h2>
              <p>You agree that there is no employment, partnership, agency, or joint venture relationship between you and V5TECH arising out of or resulting from your Use of the Site. This Notice constitutes the entire agreement between you and V5TECH governing your Use of the Site, and shall be governed by and construed in accordance with the laws of the Commonwealth of Virginia, United States of America, without regard to its conflict of law principles.</p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}

