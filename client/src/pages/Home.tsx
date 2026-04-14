import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Cloud,
  Users,
  Zap,
  BookOpen,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Technical Minimalism Design System for TechSight
 * - Deep slate background (#0f172a) with off-white text
 * - Electric cyan accents (#00d9ff) for interactive elements
 * - Asymmetric two-column layout on desktop
 * - Smooth transitions and purposeful animations
 * - Sora font for headings, Inter for body, JetBrains Mono for code
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-smooth ${
          isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : ""
        }`}
      >
        <nav className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">TechSight</div>
          <div className="flex gap-8 items-center">
            <a href="#services" className="text-sm hover:text-accent transition-smooth">
              Services
            </a>
            <a href="#expertise" className="text-sm hover:text-accent transition-smooth">
              Expertise
            </a>
            <a href="#team" className="text-sm hover:text-accent transition-smooth">
              Leadership
            </a>
            <a href="#contact" className="text-sm hover:text-accent transition-smooth">
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663441141212/C8r6kMGBEFNKQ9BW2vJSVL/tech-pattern-accent-DkCkmvLaRBfqgdDEtxuhvy.webp')`,
            backgroundSize: "400px 400px",
          }}
        />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-4 py-2 bg-secondary rounded-full text-sm text-accent font-medium">
                  Enterprise Cloud & ICT Solutions
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Cloud and ICT Infrastructure for Enterprise Success
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl">
                  TechSight delivers comprehensive cloud infrastructure, managed IT services, and strategic
                  consultancy to transform enterprise operations. Led by Dr. Chris Nwufo, our team combines
                  technical excellence with business acumen.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                  Get Started <ArrowRight size={18} />
                </Button>
                <Button variant="outline" className="border-accent text-accent hover:bg-secondary">
                  Learn More
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex gap-6 pt-4">
                <a
                  href="#"
                  className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:Mekkyfly02@yahoo.com"
                  className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="relative h-96 lg:h-full min-h-96 rounded-xl overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663441141212/C8r6kMGBEFNKQ9BW2vJSVL/hero-network-abstract-KbGVDP2aAEByJs92JZ6Lss.webp"
                alt="Cloud infrastructure and network connectivity visualization"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 border-t border-border">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Business IT Support */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <Zap className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Business IT Support</h3>
                  <p className="text-sm text-muted-foreground">24/7 Technical Assistance</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Proactive system monitoring and maintenance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Rapid incident response and resolution</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Network and infrastructure support</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Security and compliance management</span>
                </li>
              </ul>
            </Card>

            {/* Managed IT Services */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <Cloud className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Managed IT Services</h3>
                  <p className="text-sm text-muted-foreground">End-to-End Infrastructure Management</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Cloud infrastructure design and deployment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Hybrid cloud solutions and migration</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Disaster recovery and business continuity</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Performance optimization and scaling</span>
                </li>
              </ul>
            </Card>

            {/* IT Training & Capacity Development */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <BookOpen className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">IT Training & Development</h3>
                  <p className="text-sm text-muted-foreground">Upskilling Your Team</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Cloud platform certifications (Azure, AWS, GCP)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Infrastructure and DevOps training</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Security and compliance workshops</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Customized technical training programs</span>
                </li>
              </ul>
            </Card>

            {/* IT Consultancy */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <Users className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">IT Consultancy</h3>
                  <p className="text-sm text-muted-foreground">Strategic Technology Guidance</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Digital transformation strategy</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Infrastructure assessment and planning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Technology roadmap development</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <span>Cost optimization and efficiency analysis</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 border-t border-border">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-bold text-accent mb-4">Technical Expertise</h2>
              <div className="section-divider" />
            </div>

            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Cloud Platforms</h3>
                <div className="flex flex-wrap gap-3">
                  {["Microsoft Azure", "AWS", "Google Cloud", "Hybrid Cloud", "Multi-cloud"].map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-secondary text-accent rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Infrastructure & DevOps</h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Kubernetes",
                    "Docker",
                    "Terraform",
                    "CI/CD Pipelines",
                    "Infrastructure as Code",
                    "Linux/Windows",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-secondary text-accent rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Security & Compliance</h3>
                <div className="flex flex-wrap gap-3">
                  {["Identity & Access", "Network Security", "Data Protection", "Compliance", "Auditing"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-secondary text-accent rounded-lg text-sm font-medium"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section - Dr. Chris Nwufo */}
      <section id="team" className="py-20 border-t border-border">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Leadership</h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="relative h-96 lg:h-full min-h-96 rounded-xl overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663441141212/C8r6kMGBEFNKQ9BW2vJSVL/azure-infrastructure-visual-JuuiM6fST8vgFhHdypn3DT.webp"
                alt="Dr. Chris Nwufo - Founder & Lead"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            {/* Profile Content */}
            <div className="space-y-6">
              <div>
                <p className="text-accent text-sm font-medium mb-2">FOUNDER & TECHNICAL LEAD</p>
                <h3 className="text-4xl font-bold mb-2">Dr. Chris Nwufo</h3>
                <p className="text-lg text-muted-foreground">
                  Cloud Infrastructure Engineer & Academic Researcher
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                Dr. Chris Nwufo is an accomplished IT infrastructure engineer with deep expertise in cloud
                architecture and hybrid deployments, particularly with Microsoft Azure. With a background in
                both enterprise infrastructure and academic research, Dr. Nwufo brings a unique perspective to
                solving complex business challenges through technology.
              </p>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-accent mb-2">Professional Focus</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>Azure cloud infrastructure and hybrid deployments</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>Enterprise IT transformation and optimization</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>Wireless communications and advanced technologies</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>Machine learning applications in infrastructure</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-accent mb-2">Academic Research</h4>
                  <p className="text-muted-foreground">
                    Beyond infrastructure, Dr. Nwufo conducts research in wireless communications, B5G/6G
                    systems, and machine learning for communication networks, bringing cutting-edge innovation
                    to enterprise solutions.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a
                  href="mailto:Mekkyfly02@yahoo.com"
                  className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-smooth"
                >
                  <Mail size={18} />
                  Contact
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 px-6 py-3 border border-accent text-accent rounded-lg hover:bg-secondary transition-smooth"
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Future Team Section */}
          <div className="mt-16 p-8 bg-secondary rounded-lg border border-border">
            <p className="text-muted-foreground">
              <span className="text-accent font-semibold">Growing Team:</span> TechSight is expanding its
              leadership team. We're actively recruiting experienced cloud architects, infrastructure engineers,
              and IT consultants to join our mission of delivering excellence in enterprise technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-border">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-4xl font-bold mb-4">Let's Transform Your Infrastructure</h2>
              <p className="text-lg text-muted-foreground">
                Ready to modernize your IT infrastructure, migrate to the cloud, or upskill your team? Contact
                TechSight today to discuss your enterprise needs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:Mekkyfly02@yahoo.com"
                className="inline-flex items-center justify-center px-8 py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg gap-2 transition-smooth"
              >
                <Mail size={18} />
                Send Email
              </a>
              <Button variant="outline" className="border-accent text-accent hover:bg-secondary">
                Schedule Consultation
              </Button>
            </div>

            <div className="pt-8">
              <p className="text-muted-foreground mb-6">
                <span className="font-semibold text-accent">Email:</span> Mekkyfly02@yahoo.com
              </p>
              <div className="flex justify-center gap-6">
                <a
                  href="#"
                  className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:Mekkyfly02@yahoo.com"
                  className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-secondary/30">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 TechSight. Cloud and ICT Infrastructure Services for Enterprises.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-accent transition-smooth">
              Privacy
            </a>
            <a href="#" className="hover:text-accent transition-smooth">
              Terms
            </a>
            <a href="#" className="hover:text-accent transition-smooth">
              Sitemap
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
