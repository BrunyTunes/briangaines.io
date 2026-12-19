'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqpbdrpy';

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required autoComplete="name" />
      </div>
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />
      </div>
      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className={`form-status ${status === 'sent' ? 'success' : ''}`} role="status">
        {status === 'sent' && 'Message sent — thanks, I\u2019ll get back to you soon.'}
        {status === 'error' && 'Something went wrong. Try emailing me directly instead.'}
      </p>
    </form>
  );
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(r => obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <main style={{ paddingTop: '64px' }}>

      <section className={`hero ${loaded ? 'loaded' : ''}`} id="top">
        <div className="hero-media">
          <Image src="/images/hero-vintage-tech.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="hero-inner">
          <div className="label">Cybersecurity · SOC Analyst</div>
          <h1>Brian <span className="accent-word">Gaines</span></h1>
          <p className="hero-desc" style={{ maxWidth: '640px' }}>
            SOC Analyst | CompTIA Security+ | 24/7 Incident Triage, IP/Network Analysis &amp; Tier 2 Escalation | U.S. Navy Veteran (Prior Secret Clearance)
          </p>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-inner reveal">
          <div className="label">About</div>
          <h2>Background</h2>
          <div className="about-grid">
            <div className="about-bio">
              <p>
                I spend my nights directing real-time alert triage, IP/network troubleshooting, and incident escalation across 650,000+ monitored accounts in a 24/7 operations center. When an anomalous alert hits the queue, my job is to filter out the noise, diagnose the root cause, and author the Tier 2 technical escalation tickets for our entire overnight shift.
              </p>
              <p>
                My path to defensive cybersecurity combines live operational pressure with formal technical training and high-stakes documentation:
              </p>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginBottom: '24px', color: 'var(--paper-dim)', lineHeight: 1.85, fontSize: '16px' }}>
                <li style={{ marginBottom: '12px' }}>
                  <strong style={{ color: 'var(--paper)' }}>24/7 Operations &amp; Triage:</strong> Promoted to Night Security Operations Supervisor within nine months at Security Central. Experienced in maintaining strict SLA and UL regulatory compliance, managing uninterrupted alert queues during enterprise database migrations, and serving as the primary overnight escalation liaison for enterprise clients.
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <strong style={{ color: 'var(--paper)' }}>Technical Foundation:</strong> CompTIA Security+ (SY0-701) certified with an AAS in Cybersecurity and Forensics. Hands-on experience with packet inspection (Wireshark), vulnerability scanning (Nessus, OpenVAS), network reconnaissance (Nmap, Kali Linux), Linux/Windows administration, TCP/IP, DNS, SQL, and foundational Python and C.
                </li>
                <li>
                  <strong style={{ color: 'var(--paper)' }}>Military &amp; Analytical Discipline:</strong> U.S. Navy veteran (Mass Communication Specialist, prior DoD Secret clearance) with overseas deployment experience in classified environments—including forensic and operational documentation during the 2009 Maersk Alabama hostage rescue. Later earned a PhD focusing on digital surveillance systems, information design, and technical reporting.
                </li>
              </ul>
              <p>
                I am targeting Remote Tier 1 / Tier 2 SOC Analyst roles where calm overnight execution, accurate triage, and clear incident documentation matter.
              </p>
              <p style={{ fontSize: '14.5px', lineHeight: 1.75 }}>
                <strong style={{ color: 'var(--accent)' }}>Core Competencies:</strong> Incident Triage &amp; Escalation | Root-Cause Analysis | Network &amp; IP Troubleshooting | Packet Inspection (Wireshark) | Vulnerability Assessment (Nessus, OpenVAS) | Linux &amp; Windows Administration | Technical SOP &amp; Escalation Authoring | SLA Compliance
              </p>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="bio-resume-link">
                View / download résumé (PDF)
              </a>
            </div>
            <div className="facts-strip">
              <div className="fact-tile wide">
                <span className="fact-label">Focus</span>
                <span className="fact-value">Remote Tier 1 / Tier 2 SOC Operations · Incident Triage</span>
              </div>
              <div className="fact-tile">
                <span className="fact-label">Tooling</span>
                <span className="fact-value">Wazuh SIEM · Wireshark · Python</span>
              </div>
              <div className="fact-tile">
                <span className="fact-label">Vuln &amp; Recon</span>
                <span className="fact-value">Nessus · OpenVAS · Nmap · Kali</span>
              </div>
              <div className="fact-tile">
                <span className="fact-label">Credentials</span>
                <span className="fact-value">CompTIA Security+ (SY0-701)</span>
              </div>
              <div className="fact-tile">
                <span className="fact-label">Clearance</span>
                <span className="fact-value">U.S. Navy Veteran · Prior DoD Secret</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="work">
        <div className="section-inner reveal">
          <div className="label">Work</div>
          <h2>Selected Projects</h2>
          <p className="section-lede">Hands-on SIEM detection labs, packet-level intrusion forensics, and Python triage automation built for real SOC workflows.</p>
          <div className="bento">
            <a href="https://github.com/BrunyTunes/wazuh-siem-intrusion-detection-lab" target="_blank" rel="noopener noreferrer" className="bento-tile featured">
              <span className="bento-tag">SIEM Detection &amp; Triage</span>
              <span className="bento-title">Enterprise SIEM Intrusion Lab (Wazuh)</span>
              <p className="bento-desc">
                Deployed a three-node SOC lab simulating Nmap reconnaissance, 328 Hydra SSH brute-force attempts, and unauthorized root cron persistence — ingesting 1,193 correlated alerts with real-time FIM detection.
              </p>
              <div className="bento-tech">
                <span className="bento-chip">Wazuh SIEM</span>
                <span className="bento-chip">MITRE ATT&amp;CK</span>
                <span className="bento-chip">Linux FIM</span>
                <span className="bento-chip">Hydra / Nmap</span>
              </div>
              <span className="bento-arrow">View on GitHub →</span>
            </a>

            <a href="https://github.com/BrunyTunes/malware-pcap-c2-investigation" target="_blank" rel="noopener noreferrer" className="bento-tile wide">
              <span className="bento-tag">Network Forensics</span>
              <span className="bento-title">NetSupport RAT C2 Traffic Analysis</span>
              <p className="bento-desc">
                Reconstructed a drive-by compromise kill chain in Wireshark from malicious redirect to masqueraded payload delivery and 60-second HTTP C2 beaconing.
              </p>
              <div className="bento-tech">
                <span className="bento-chip">Wireshark</span>
                <span className="bento-chip">PCAP Forensics</span>
                <span className="bento-chip">IOC Extraction</span>
              </div>
              <span className="bento-arrow">View on GitHub →</span>
            </a>

            <a href="https://github.com/BrunyTunes/phish-triage-cli" target="_blank" rel="noopener noreferrer" className="bento-tile">
              <span className="bento-tag">SOAR / Python</span>
              <span className="bento-title">Phishing IOC Triage CLI</span>
              <p className="bento-desc">
                Zero-dependency Python CLI that validates SPF/DKIM/DMARC headers, hashes attachments, and defangs IOCs with JSON output.
              </p>
              <span className="bento-arrow">View repo →</span>
            </a>

            <a href="https://github.com/BrunyTunes" target="_blank" rel="noopener noreferrer" className="bento-tile cta">
              <span className="bento-tag">More</span>
              <span className="bento-title">See everything on GitHub</span>
              <span className="bento-arrow">github.com/BrunyTunes →</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="writing">
        <div className="section-inner reveal">
          <div className="label">Writing</div>
          <h2>Notes</h2>
          <div className="post-list">
            <Link href="/writing/dress-blues-to-blue-team" className="post-row">
              <div className="post-main">
                <span className="post-title">From Dress Blues to Blue Team: What a Navy Career and a PhD in Rhetoric Have in Common With a SOC</span>
                <span className="post-desc">Crisis documentation during the 2009 Maersk Alabama rescue, applied surveillance ethics, and translating technical telemetry for stakeholders under pressure.</span>
              </div>
              <span className="post-meta">Aug 2026 · 8 min</span>
              <span className="post-arrow">Read →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="contact" style={{ borderBottom: 'none' }}>
        <div className="section-inner reveal">
          <div className="label">Contact</div>
          <h2>Get in Touch</h2>
          <div className="contact-layout">
            <div className="contact-links">
              <a href="mailto:brian@briangaines.io" className="contact-link">
                <span className="fact-label">Email</span>
                <span className="fact-value">brian@briangaines.io</span>
              </a>
              <a href="https://github.com/BrunyTunes" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="fact-label">GitHub</span>
                <span className="fact-value">github.com/BrunyTunes</span>
              </a>
              <a href="https://www.linkedin.com/in/brian-gaines-cybersecurity/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="fact-label">LinkedIn</span>
                <span className="fact-value">linkedin.com/in/brian-gaines-cybersecurity</span>
              </a>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-inner">
          <div className="footer-left">
            <span>© 2026 Brian Gaines</span>
            <span>Last updated December 2026</span>
          </div>
        </div>
      </footer>

    </main>
  );
}



