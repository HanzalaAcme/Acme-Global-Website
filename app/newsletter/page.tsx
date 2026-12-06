import type { Metadata } from "next";
import Image from "next/image";
import styles from "./newsletter.module.css";

export const metadata: Metadata = {
  title: "ACME Global Hub Connect · Newsletter · Q4 2026 | ACME Global Hub",
  description:
    "The Q4 2026 edition of ACME Global Hub Connect, covering cloud, cybersecurity, AI, ERP and specialist talent.",
  alternates: { canonical: "/newsletter" },
  icons: { icon: "/newsletter-assets/icon.png" },
};

const partnershipSubject = "Partnership enquiry";
const partnershipBody =
  "Dear ACME Global Hub team,\n\nI would like to explore a partnership.\n\nName: \nCompany: \nCountry: ";

function partnershipEmail(recipient: string) {
  return `mailto:${recipient}?subject=${encodeURIComponent(partnershipSubject)}&body=${encodeURIComponent(partnershipBody)}`;
}

export default function NewsletterPage() {
  return (
    <div id="top" className={styles.issue}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <Image
            src="/newsletter-assets/logo.png"
            alt="ACME Global Hub"
            width={640}
            height={201}
            unoptimized
          />
          <div className={styles.edition}>
            ACME Global Hub Connect · Q4 2026 Edition
          </div>
          <h1>One Partner. Every Layer of Your Digital Enterprise.</h1>
          <p>
            Cloud, cybersecurity, AI, ERP and specialist talent, delivered from
            Hyderabad to enterprises across the GCC.
          </p>
          <p className={styles.tagline}>Services. Anywhere. Everywhere.</p>
        </div>
      </header>
      <nav aria-label="Newsletter sections">
        <div className={styles.container}>
          <a href="#about">About</a>
          <a href="#story">Feature Story</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#cloud">Cloud Journey</a>
          <a href="#talent">Talent</a>
          <a href="#partners">Partners</a>
          <a href="#insights">Insights</a>
          <a href="#people">People</a>
          <a href="#presence">Presence</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <main className={styles.container}>
        <section id="about">
          <div className={styles.eyebrow}>About ACME Global Hub</div>
          <h2>Digital transformation, delivered as a service</h2>
          <p className={styles.lead}>
            ACME Global Hub is a digital transformation company that uses
            advanced technologies to help businesses improve operational
            efficiency, agility and competitiveness. Our core offerings are
            Cloud Services and Remote IT Services. Based in Hyderabad, India, we
            are a subsidiary of ACME Global Hub Bahrain and focus on Kuwait,
            Qatar, Jordan, UAE, Saudi Arabia and Oman.
          </p>
          <div className={styles.visionGrid}>
            <div className={styles.card}>
              <div className={styles.eyebrow}>Vision</div>
              <p>
                To be the regional leader by setting benchmarks for superior
                quality products, innovative services and long-term
                partnerships.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.eyebrow}>Mission</div>
              <p>
                To deliver value to our esteemed clientele by offering
                best-in-class technology solutions that work for their business
                advantage.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.eyebrow}>Values</div>
              <ul className={styles.bulletList}>
                <li>Constant Innovation</li>
                <li>Uncompromising Quality</li>
                <li>Trust &amp; Responsibility</li>
                <li>Commitment for every Client</li>
                <li>Ethical Business Behavior</li>
              </ul>
            </div>
          </div>
          <div className={styles.band}>
            <h3>Our business model: Everything-as-a-Service (XaaS)</h3>
            <div className={styles.tags}>
              <span>Comprehensive service portfolio</span>
              <span>Scalable and flexible solutions</span>
              <span>Enhanced client value</span>
              <span>Competitive differentiation</span>
            </div>
          </div>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="story">
          <div className={styles.eyebrow}>Feature Story</div>
          <h2>Building resilience across the stack</h2>
          <div className={styles.metadata}>
            <span>Industry: Financial Services</span>
            <span>Region: GCC</span>
          </div>
          <p className={styles.lead}>
            A regional enterprise wanted one accountable partner for its cloud,
            security and recovery capabilities, rather than several separate
            vendors.
          </p>
          <div className={styles.storyBlock}>
            <b>Challenge</b>
            <p>
              Infrastructure was spread across on-premises and hosted
              environments. Backups had never been tested end to end, monitoring
              stopped outside business hours, and security tools operated in
              isolation. Leadership needed confidence that critical services
              could be restored quickly.
            </p>
          </div>
          <div className={styles.storyBlock}>
            <b>Solution</b>
            <p>ACME Global Hub implemented an integrated solution:</p>
            <ul className={styles.bulletList}>
              <li>
                <strong>Cloud infrastructure and migration</strong> to a
                consolidated environment
              </li>
              <li>
                <strong>Remote infrastructure management</strong> with
                round-the-clock monitoring
              </li>
              <li>
                <strong>Cybersecurity</strong> with centralised monitoring and
                response
              </li>
              <li>
                <strong>Backup and disaster recovery</strong> with scheduled
                recovery drills
              </li>
              <li>
                <strong>Ongoing application support</strong> under one service
                agreement
              </li>
            </ul>
          </div>
          <div className={[styles.storyBlock, styles.outcome].join(" ")}>
            <b>Outcome</b>
          </div>
          <div className={styles.metrics}>
            <div>
              <b>36 hrs → 4 hrs</b>
              <small>recovery time in a live DR drill</small>
            </div>
            <div>
              <b>24×7</b>
              <small>monitoring across the estate</small>
            </div>
          </div>
          <p className={styles.lead}>
            The client now works with a single service partner, a tested
            recovery plan and measurable service levels.
          </p>
          <a
            className={styles.button}
            href={
              "mailto:sales@acmeglobal.tech?subject=Resilience%20roadmap%20enquiry&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20discuss%20my%20cloud,%20security%20and%20recovery%20roadmap.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
            }
          >
            Discuss your resilience roadmap
          </a>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="portfolio">
          <div className={styles.eyebrow}>Service Portfolio</div>
          <h2>What we deliver</h2>
          <p className={styles.lead}>Tap a service area to expand it.</p>
          <details>
            <summary>Cloud &amp; XaaS platforms</summary>
            <p>
              <b>Backup-as-a-Service:</b> off-site protection with Veeam (Cloud
              Connect, Office 365, Replication) and Veritas (Backup Exec,
              NetBackup, SaaS Backup).
            </p>
            <p>
              <b>Storage-as-a-Service:</b> file and archive storage on AWS,
              Azure, GCP and OCI.
            </p>
            <p>
              <b>Database-as-a-Service:</b> Amazon RDS, Google Cloud SQL, Azure
              SQL Database and Oracle Cloud Database.
            </p>
            <p>
              <b>DR-as-a-Service:</b> Amazon Elastic Disaster Recovery, Azure
              Site Recovery, Google Cloud and OCI Disaster Recovery.
            </p>
            <p>
              <b>Also:</b> Desktop-as-a-Service and Cloud Migration Services.
            </p>
          </details>
          <details>
            <summary>ERP-as-a-Service</summary>
            <p>
              Consulting, implementations, upgrades and patches, migration to
              cloud, annual maintenance, application DBA services and ERP
              resource augmentation.
            </p>
            <div className={styles.tags}>
              <span>SAP</span>
              <span>Oracle Fusion</span>
              <span>Oracle E-Business Suite</span>
              <span>PACT Revenu+</span>
              <span>Dynamics 365</span>
            </div>
          </details>
          <details>
            <summary>Cyber Security Services</summary>
            <div className={styles.tags}>
              <span>SIEM</span>
              <span>Managed SOC (MSOC)</span>
              <span>Managed NOC (MNOC)</span>
              <span>Identity &amp; Access Management</span>
              <span>Privileged Access Management</span>
              <span>EDR, NDR, NAC &amp; DLP</span>
              <span>VAPT</span>
              <span>Cloud Security</span>
              <span>Microsoft 365 Security</span>
              <span>Cloud Managed Firewall &amp; WAF</span>
            </div>
            <p>
              Platforms include Elastic, Microsoft Sentinel and Cisco Splunk.
            </p>
          </details>
          <details>
            <summary>Remote Infrastructure Managed (RIM) Services</summary>
            <ul className={styles.bulletList}>
              <li>
                Remote monitoring and management of servers, VMs, storage and
                network devices
              </li>
              <li>
                System administration, network management and datacenter device
                management
              </li>
              <li>Securing servers against internal and external threats</li>
              <li>
                Proactive issue detection and resolution with real-time alerts
              </li>
              <li>
                Hybrid cloud monitoring, performance and availability management
              </li>
            </ul>
            <p>
              Tooling: HPE GreenLake, HPE OneView, ManageEngine OpManager,
              SolarWinds.
            </p>
          </details>
          <details>
            <summary>DevOps-as-a-Service</summary>
            <p>
              <b>Azure DevOps:</b> one platform for Agile design, Git code
              management, testing and CI/CD deployment.
            </p>
            <p>
              <b>AWS DevOps:</b> secure code storage, version control and
              automated build, test and deploy to AWS or on-premises.
            </p>
          </details>
          <details>
            <summary>AI-as-a-Service (AIaaS)</summary>
            <p>
              <b>AWS AI:</b> SageMaker, Rekognition, Comprehend, Bedrock, Lex,
              Polly.
            </p>
            <p>
              <b>Azure AI:</b> Azure OpenAI Service, AI Vision, Language,
              Speech, Search.
            </p>
            <p>
              <b>Microsoft Copilot:</b> Microsoft 365 Copilot, GitHub Copilot,
              Copilot for Azure, Copilot in Power Platform.
            </p>
            <p>
              <b>Oracle AI:</b> OCI Generative AI, Vision, Language, Speech,
              Document Understanding.
            </p>
          </details>
          <details>
            <summary>Global Capability Centre</summary>
            <p>
              Corporates in the GCC can set up a Global Capability Centre in
              India as a strategic hub for their onsite IT teams, drawing on
              India’s skilled talent and cost-effective environment to deliver
              global IT services. Scope covers software development and
              maintenance, application support, infrastructure management, QA
              and testing, cybersecurity, and data analytics and BI.
            </p>
          </details>
          <a
            className={styles.button}
            href={
              "mailto:sales@acmeglobal.tech?subject=Service%20portfolio%20enquiry&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20discuss%20your%20service%20portfolio.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
            }
          >
            Talk to a solutions specialist
          </a>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="cloud">
          <div className={styles.eyebrow}>Cloud Journey</div>
          <h2>Digital transformation through cloud and AI</h2>
          <p className={styles.lead}>
            Organisations are building digital-first business models, and the
            cloud is the core. Our four-stage approach keeps every migration
            structured and measurable.
          </p>
          <div className={[styles.grid, styles.fourColumns].join(" ")}>
            <div className={styles.card}>
              <div className={styles.number}>1</div>
              <h3>Assess</h3>
              <ul className={styles.bulletList}>
                <li>Involve stakeholders</li>
                <li>Calculate TCO</li>
                <li>Discover and evaluate apps</li>
              </ul>
            </div>
            <div className={styles.card}>
              <div className={styles.number}>2</div>
              <h3>Migrate &amp; Modernize</h3>
              <ul className={styles.bulletList}>
                <li>Select a migration strategy</li>
                <li>Apply the strategy</li>
                <li>Find recommended tools</li>
              </ul>
            </div>
            <div className={styles.card}>
              <div className={styles.number}>3</div>
              <h3>Optimize</h3>
              <ul className={styles.bulletList}>
                <li>Analyze your cost</li>
                <li>Save with offers</li>
                <li>Re-invest to do more</li>
              </ul>
            </div>
            <div className={styles.card}>
              <div className={styles.number}>4</div>
              <h3>Secure &amp; Manage</h3>
              <ul className={styles.bulletList}>
                <li>Security</li>
                <li>Data protection</li>
                <li>Monitoring</li>
              </ul>
            </div>
          </div>
          <a
            className={styles.button}
            href={
              "mailto:sales@acmeglobal.tech?subject=Cloud%20assessment%20enquiry&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20start%20a%20cloud%20assessment.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
            }
          >
            Start a cloud assessment
          </a>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="talent">
          <div className={styles.eyebrow}>Talent Services</div>
          <h2>Flexible, expert IT staffing on demand</h2>
          <p className={styles.lead}>
            Empowering GCC corporates to hire top IT and technical talent.
          </p>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>Short-term staffing</h3>
              <p>
                Temporary IT professionals for specific durations. Fills skill
                gaps and supports project needs without long-term commitment.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Long-term deputations</h3>
              <p>
                Professionals working on-site with your team, with deep
                integration and knowledge transfer.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Offshore staffing</h3>
              <p>
                Cost-effective IT talent from India with specialised skills and
                time-zone flexibility.
              </p>
            </div>
          </div>
          <div className={styles.band}>
            <h3>Recruitment-as-a-Service (RaaS)</h3>
            <p>
              <b>Success-based model:</b> no upfront investment; we succeed when
              you find the right candidate. <b>Committed partnership model:</b>{" "}
              dedicated resources and prioritised service for faster results.
            </p>
            <div className={styles.tags}>
              <span>Software developers</span>
              <span>Cybersecurity experts</span>
              <span>Data analysts</span>
              <span>Cloud architects</span>
              <span>Network, server &amp; storage engineers</span>
              <span>AI &amp; ML engineers</span>
            </div>
          </div>
          <div className={styles.band}>
            <h3>Employee re-badging</h3>
            <p>
              We take employees onto our rolls and run payroll: transition
              assessment, onboarding, HR and payroll support, change management
              and post-transition support.
            </p>
          </div>
          <a
            className={styles.button}
            href={
              "mailto:sales@acmeglobal.tech?subject=Specialist%20hiring%20enquiry&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20discuss%20specialist%20hiring.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
            }
          >
            Discuss specialist hiring
          </a>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="partners">
          <div className={styles.eyebrow}>Partner Spotlight</div>
          <h2>Microsoft</h2>
          <p className={styles.lead}>
            Each edition features one partner and the depth of our
            collaboration.
          </p>
          <div className={[styles.grid, styles.fourColumns].join(" ")}>
            <div className={styles.card}>
              <h3>ERP</h3>
              <p>
                Dynamics 365 Finance and Operations, Business Central and CRM.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Workplace</h3>
              <p>Microsoft 365: Exchange Online, Teams, Intune and Defender.</p>
            </div>
            <div className={styles.card}>
              <h3>Data &amp; low-code</h3>
              <p>Power BI, Power Apps and Power Automate.</p>
            </div>
            <div className={styles.card}>
              <h3>AI &amp; security</h3>
              <p>Copilot, Azure OpenAI, Sentinel and Azure DevOps.</p>
            </div>
          </div>
          <div className={styles.band}>
            <h3>Certified expertise</h3>
            <p>
              Our technical specialists hold certifications in Microsoft
              Dynamics 365 and Azure.
            </p>
          </div>
          <a
            className={styles.button}
            href={
              "mailto:sales@acmeglobal.tech?subject=Microsoft%20solutions%20enquiry&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20explore%20Microsoft%20solutions%20with%20ACME%20Global%20Hub.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
            }
          >
            Explore Microsoft solutions
          </a>
          <div className={styles.band}>
            <h3>Our wider technology ecosystem</h3>
            <p>Hyperscalers and strategic OEM partners for cloud.</p>
            <div className={styles.tags}>
              <span>AWS</span>
              <span>Microsoft Azure</span>
              <span>Google Cloud</span>
              <span>Oracle Cloud</span>
              <span>VMware</span>
              <span>Nutanix</span>
              <span>Red Hat</span>
              <span>Citrix</span>
              <span>HPE GreenLake</span>
              <span>Cisco Splunk</span>
              <span>AppDynamics</span>
              <span>Palo Alto Networks</span>
              <span>FortiCloud</span>
              <span>Trend Micro</span>
              <span>CrowdStrike</span>
              <span>Symantec</span>
              <span>Veeam</span>
              <span>Veritas</span>
            </div>
          </div>
          <p className={styles.lead}>
            <b>Next edition:</b> Amazon Web Services
          </p>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="insights">
          <div className={styles.eyebrow}>Insights</div>
          <h2>Establishing a baseline before an AI pilot</h2>
          <p className={styles.lead}>
            Three steps that make the business value of an AI pilot measurable.
          </p>
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.number}>1</div>
              <h3>Select a focus area</h3>
              <p>
                IT support, finance, ERP, document processing or security
                operations.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.number}>2</div>
              <h3>Define one success measure</h3>
              <p>
                For example, resolution time, invoice cycle time or error rate.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.number}>3</div>
              <h3>Record the current value</h3>
              <p>
                This baseline is the evidence against which the pilot is
                assessed.
              </p>
            </div>
          </div>
          <a
            className={styles.button}
            href={
              "mailto:sales@acmeglobal.tech?subject=AI%20pilot%20enquiry&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20plan%20an%20AI%20pilot.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
            }
          >
            Plan an AI pilot
          </a>
          <div className={styles.band}>
            <h3>ERP review</h3>
            <p>Five indicators that an ERP review is warranted.</p>
            <a
              className={styles.button}
              href={
                "mailto:sales@acmeglobal.tech?subject=ERP%20roadmap%20enquiry&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20discuss%20my%20ERP%20roadmap.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
              }
            >
              Discuss your ERP roadmap
            </a>
          </div>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="people">
          <div className={styles.eyebrow}>People</div>
          <h2>Certified expertise, team-wide</h2>
          <p className={styles.lead}>
            Verified depth across the team, not reliance on a single expert.
          </p>
          <div className={styles.stat}>
            <b>1,000+</b>
            <span>certifications held across our technical team</span>
          </div>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>Certified in</h3>
              <ul className={styles.bulletList}>
                <li>Microsoft Dynamics 365 &amp; Azure</li>
                <li>AWS &amp; Cloud Infrastructure</li>
                <li>Cisco Networking &amp; Security</li>
                <li>HPE Infrastructure &amp; Data Center</li>
                <li>NVIDIA AI &amp; Accelerated Computing</li>
              </ul>
            </div>
            <div className={styles.card}>
              <h3>Practice areas</h3>
              <ul className={styles.bulletList}>
                <li>Cloud &amp; ERP Solutions</li>
                <li>Enterprise Infrastructure &amp; Integration</li>
                <li>Cybersecurity</li>
                <li>Data &amp; AI</li>
                <li>Solution Design &amp; Architecture</li>
              </ul>
            </div>
          </div>
          <div className={styles.band}>
            <h3>Partner engagement opportunity</h3>
            <p>
              For complex technical requirements or upcoming customer
              discussions, we can arrange a consultation and bring a certified
              specialist into your call.
            </p>
            <a
              className={styles.button}
              href={
                "mailto:sales@acmeglobal.tech?subject=Technical%20consultation%20request&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20arrange%20a%20technical%20consultation%20with%20a%20specialist.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
              }
            >
              Request a technical consultation
            </a>
          </div>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="presence">
          <div className={styles.eyebrow}>Our Presence</div>
          <h2>Upcoming event: GITEX GLOBAL 2026</h2>
          <p className={styles.lead}>
            Dubai, 7–11 December 2026. Summit: 7 December, Dubai World Trade
            Centre. Exhibition: 8–11 December, Expo City Dubai.
          </p>
          <a
            className={styles.button}
            href={
              "mailto:sales@acmeglobal.tech?subject=Meeting%20request%20around%20GITEX%20GLOBAL%202026&body=Dear%20ACME%20Global%20Hub%20team%2C%0A%0AI%20would%20like%20to%20request%20a%20meeting%20around%20GITEX%20GLOBAL%202026.%0A%0AName%3A%20%0ACompany%3A%20%0ACountry%3A%20"
            }
          >
            Request a meeting
          </a>
          <div className={styles.band}>
            <h3>Delivery from Hyderabad, serving the GCC</h3>
            <div className={styles.tags}>
              <span>Bahrain</span>
              <span>Kuwait</span>
              <span>Qatar</span>
              <span>Jordan</span>
              <span>UAE</span>
              <span>Saudi Arabia</span>
              <span>Oman</span>
            </div>
          </div>
          <a className={styles.backToTop} href="#top">
            ↑ Back to top
          </a>
        </section>
        <section id="contact">
          <div className={styles.eyebrow}>Take the next step</div>
          <h2>Partner with us</h2>
          <p className={styles.lead}>
            Speak to our team about cloud, security, AI, ERP or talent
            requirements.
          </p>
          <div className={styles.actions}>
            <a
              className={styles.button}
              href={partnershipEmail("sales@acmeglobal.tech")}
            >
              Email sales@acmeglobal.tech
            </a>
            <a
              className={styles.button}
              href={partnershipEmail("Snigdha.M@acmeglobal.tech")}
            >
              Email Snigdha.M@acmeglobal.tech
            </a>
            <a className={styles.button} href="tel:+914040117924">
              Call +91 40 40117924
            </a>
            <a className={styles.button} href="#top">
              ↑ Back to top
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
