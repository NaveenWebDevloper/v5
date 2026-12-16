import React from 'react';
import ServicePageTemplate from '../components/ServicePageTemplate.jsx';

export function ItConsultingPage() {
  return (
    <ServicePageTemplate
      breadcrumb="IT Consulting"
      eyebrow="IT Consulting"
      titlePrefix="Strategic technology"
      titleAccent="built to scale"
      lead="Transform your business with strategic IT consulting that helps you navigate the digital landscape, modernize legacy systems, and optimize technology investments."
      primaryCtaLabel="Request a Consultation"
      primaryCtaService="IT Consulting"
      secondaryCtaLabel="Explore AI Services"
      secondaryCtaTo="/ai-services"
      sectionEyebrow="Capabilities"
      sectionTitlePrefix="What our IT consulting"
      sectionTitleAccent="covers"
      sectionLead="We align your technology roadmap with measurable business outcomes across four core pillars."
      cards={[
        ['01', 'Strategy & Planning', 'Technology assessments, architecture roadmaps, vendor evaluation, and IT budget planning tailored to your operational goals and growth stage.'],
        ['02', 'Digital Transformation', 'Modernizing legacy workflows, automating manual processes, and integrating enterprise applications so teams move faster with fewer bottlenecks.'],
        ['03', 'Cloud Solutions', 'Cloud readiness assessments, seamless migrations, hybrid-cloud architecture, and cost optimization across AWS, Azure, and Google Cloud.'],
        ['04', 'Cybersecurity', 'Risk assessments, security posture hardening, compliance alignment, and proactive monitoring to protect critical business data and infrastructure.']
      ]}
      processEyebrow="Our Approach"
      processTitlePrefix="How we partner with"
      processTitleAccent="your team"
      processLead="Practical, transparent delivery backed by seasoned consultants in the USA and India."
      processSteps={[
        ['1', 'Discover & Assess', 'We audit your current systems, workflows, and business priorities to identify high-impact opportunities and risks.'],
        ['2', 'Architect & Build', 'Our engineers and architects design clear, maintainable solutions and execute with agile milestones and full visibility.'],
        ['3', 'Enable & Support', 'We hand over clean documentation, train your internal teams, and provide ongoing advisory or staffing support as you scale.']
      ]}
      bannerTitle="Planning a cloud, security, or modernization initiative?"
      bannerText="Speak with our IT consulting team to scope your roadmap and timeline."
    />
  );
}

export function StaffingPage() {
  return (
    <ServicePageTemplate
      breadcrumb="Staffing Solutions"
      eyebrow="Staffing Solutions"
      titlePrefix="Connecting global businesses with"
      titleAccent="exceptional technology talent"
      lead="Find the right people across software development, cloud, data engineering, AI, and cybersecurity with tailored staffing services designed for your organization."
      primaryCtaLabel="Submit Your Staffing Requirements"
      primaryCtaService="Staffing Solutions"
      secondaryCtaLabel="Explore RPO Services"
      secondaryCtaTo="/rpo"
      sectionEyebrow="Hiring Models"
      sectionTitlePrefix="Flexible staffing built around"
      sectionTitleAccent="your team"
      sectionLead="Whether you need a single specialist or an entire delivery squad, we match skills, culture, and urgency."
      cards={[
        ['01', 'Permanent Staffing', 'Full-time direct-hire placements thoroughly screened for technical capability, domain experience, and long-term cultural fit.'],
        ['02', 'Contract Staffing', 'Specialized IT and engineering contractors ready to join project sprints, system migrations, or seasonal surges without long-term overhead.'],
        ['03', 'Temporary Staffing', 'Agile short-term workforce coverage to maintain productivity during leaves, peak workloads, or transitional business phases.'],
        ['04', 'Executive Search', 'Discreet, targeted search for senior technology leaders, directors, and specialized executives who shape company direction.']
      ]}
      processEyebrow="Our Process"
      processTitlePrefix="Fast, rigorous"
      processTitleAccent="candidate vetting"
      processLead="Every candidate is evaluated before reaching your hiring managers."
      processSteps={[
        ['1', 'Role Calibration', 'We align with your hiring leads on must-have skills, team dynamics, compensation bands, and target start dates.'],
        ['2', 'Technical & Cultural Screening', 'Our recruiters and domain specialists verify hands-on experience, communication, and reference checks.'],
        ['3', 'Shortlist & Onboarding', 'You receive a focused shortlist of interview-ready candidates, with coordinated scheduling and smooth onboarding.']
      ]}
      bannerTitle="Need vetted technology talent on your team quickly?"
      bannerText="Share your open roles and let our recruiting specialists deliver a qualified shortlist."
    />
  );
}

export function RpoPage() {
  return (
    <ServicePageTemplate
      breadcrumb="RPO Services"
      eyebrow="RPO Services"
      titlePrefix="Scalable recruitment"
      titleAccent="managed end-to-end"
      lead="Streamline your recruitment with Recruitment Process Outsourcing. We manage your hiring pipeline so your leaders can focus on core business growth."
      primaryCtaLabel="Discuss RPO"
      primaryCtaService="RPO Services"
      secondaryCtaLabel="Explore Payroll Services"
      secondaryCtaTo="/payroll"
      sectionEyebrow="What's Included"
      sectionTitlePrefix="Full-cycle"
      sectionTitleAccent="recruitment delivery"
      sectionLead="Our RPO teams embed into your hiring workflow with transparent metrics and consistent candidate quality."
      gridCols={3}
      cards={[
        ['01', 'End-to-End Recruitment', 'Requisition intake, sourcing, screening, interview coordination, and offer management handled under one cohesive process.'],
        ['02', 'Talent Mapping', 'Market intelligence, competitor benchmarking, and proactive talent pipelines so critical roles are never left waiting.'],
        ['03', 'Onboarding Solutions', 'Structured pre-boarding, documentation tracking, and day-one readiness that improve candidate retention and ramp-up speed.']
      ]}
      processEyebrow="Why RPO"
      processTitlePrefix="Built for predictable"
      processTitleAccent="hiring outcomes"
      processLead="Lower cost-per-hire, faster time-to-fill, and a consistent employer brand experience."
      processSteps={[
        [null, 'Elastic Hiring Capacity', 'Scale recruiting bandwidth up during rapid expansion or new project launches, and scale down seamlessly when hiring stabilizes.'],
        [null, 'Dedicated USA & India Sourcing', 'Leverage recruiting teams across Sterling, Virginia and Hyderabad, India for extended sourcing coverage and faster turnaround.']
      ]}
      bannerTitle="Ready to streamline your hiring pipeline?"
      bannerText="Let's design an RPO engagement tailored to your hiring volume and timeline."
    />
  );
}

export function PayrollPage() {
  return (
    <ServicePageTemplate
      breadcrumb="Payroll Services"
      eyebrow="Payroll Services"
      titlePrefix="Accurate, compliant"
      titleAccent="payroll management"
      lead="Simplify payroll management with reliable, compliant, and efficient payroll services that remove administrative burden from your internal teams."
      primaryCtaLabel="Request Payroll Support"
      primaryCtaService="Payroll Services"
      secondaryCtaLabel="Explore IT Consulting"
      secondaryCtaTo="/it-consulting"
      sectionEyebrow="Capabilities"
      sectionTitlePrefix="Everything needed for"
      sectionTitleAccent="worry-free payroll"
      sectionLead="We handle recurring pay runs, statutory filings, and employee administration with accuracy and confidentiality."
      cards={[
        ['01', 'Payroll Processing', 'Timely, accurate pay runs for salaried, hourly, and contract workforces with direct deposit, pay stubs, and audit-ready reporting.'],
        ['02', 'Tax Compliance', 'Federal, state, and local tax withholdings, filings, and year-end forms managed in alignment with current statutory regulations.'],
        ['03', 'Benefits Administration', 'Streamlined management of deductions, enrollments, and employee benefit records synced cleanly with every pay cycle.'],
        ['04', 'Time & Attendance Tracking', 'Timesheet verification, overtime calculation, and leave tracking integrated directly into payroll runs to eliminate manual errors.']
      ]}
      bannerTitle="Want to simplify payroll for your workforce?"
      bannerText="Talk to our team about transitioning your payroll operations with zero disruption."
    />
  );
}

