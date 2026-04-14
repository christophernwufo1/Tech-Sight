import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Cloud,
  Radio,
  Brain,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
} from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Technical Minimalism Design System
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
          <div className="text-2xl font-bold text-accent">Portfolio</div>
          <div className="flex gap-8 items-center">
            <a href="#about" className="text-sm hover:text-accent transition-smooth">
              About
            </a>
            <a href="#expertise" className="text-sm hover:text-accent transition-smooth">
              Expertise
            </a>
            <a href="#research" className="text-sm hover:text-accent transition-smooth">
              Research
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
                  Infrastructure & Research Engineer
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Cloud Architecture & Wireless Innovation
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Specialized in designing scalable Azure hybrid deployments and advancing next-generation
                  wireless communication systems through machine learning research.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                  View My Work <ArrowRight size={18} />
                </Button>
                <Button variant="outline" className="border-accent text-accent hover:bg-secondary">
                  Download CV
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex gap-6 pt-4">
                <a
                  href="#"
                  className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
                >
                  <Github size={20} />
                </a>
                <a
                  href="#"
                  className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="#"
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
                alt="Network visualization representing cloud infrastructure and wireless connectivity"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 border-t border-border">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-bold text-accent mb-4">About Me</h2>
              <div className="section-divider" />
            </div>

            <div className="lg:col-span-2 space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am an IT infrastructure engineer with deep expertise in cloud architecture and hybrid
                deployments, particularly with Microsoft Azure. My professional focus centers on designing
                resilient, scalable systems that bridge on-premises infrastructure with cloud-native
                environments.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Beyond infrastructure, I am an academic researcher exploring the frontiers of wireless
                communication and machine learning. My research specializes in B5G/6G communication systems,
                where I investigate how deep learning and advanced signal processing can unlock the next
                generation of wireless networks.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                This dual expertise allows me to bridge the gap between enterprise infrastructure demands
                and cutting-edge research innovation, creating solutions that are both practically deployable
                and scientifically rigorous.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 border-t border-border">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Areas of Expertise</h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Infrastructure Expertise */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <Cloud className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Cloud Infrastructure</h3>
                  <p className="text-sm text-muted-foreground">Azure & Hybrid Deployments</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Azure virtual networking and hybrid connectivity</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Infrastructure as Code (IaC) with Terraform and ARM templates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Kubernetes orchestration and containerization</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>High-availability and disaster recovery architectures</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Security hardening and compliance frameworks</span>
                </li>
              </ul>
            </Card>

            {/* Wireless Communications */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <Radio className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Wireless Communications</h3>
                  <p className="text-sm text-muted-foreground">B5G/6G Systems</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Signal processing and channel modeling</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Millimeter-wave and terahertz communications</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>MIMO systems and beamforming techniques</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Network optimization and resource allocation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Spectrum sensing and cognitive radio systems</span>
                </li>
              </ul>
            </Card>

            {/* Machine Learning */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <Brain className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Machine Learning & AI</h3>
                  <p className="text-sm text-muted-foreground">Deep Learning for Communications</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Deep neural networks for signal detection and classification</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Reinforcement learning for network optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Convolutional and recurrent neural architectures</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Federated learning for distributed systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Transfer learning and domain adaptation</span>
                </li>
              </ul>
            </Card>

            {/* Technical Skills */}
            <Card className="bg-card border-border p-8 hover-lift">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-secondary rounded-lg">
                  <Code2 className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Technical Stack</h3>
                  <p className="text-sm text-muted-foreground">Tools & Technologies</p>
                </div>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Languages: Python, C++, Go, PowerShell, Bash</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>ML Frameworks: TensorFlow, PyTorch, Keras</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Cloud: Azure, AWS, GCP</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>DevOps: Docker, Kubernetes, CI/CD pipelines</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">•</span>
                  <span>Simulation: MATLAB, GNU Radio, ns-3</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-20 border-t border-border">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Research & Publications</h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* Research Focus Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663441141212/C8r6kMGBEFNKQ9BW2vJSVL/wireless-6g-research-2Sqh73dBRtZ77TWDjwYgfJ.webp"
                  alt="Wireless communication and 6G technology visualization"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-3">B5G/6G Communication Systems</h3>
                  <p className="text-muted-foreground">
                    Investigating advanced signal processing and machine learning techniques for next-generation
                    wireless networks. Focus areas include intelligent reflecting surfaces (IRS), terahertz
                    communications, and semantic communication systems.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3">Deep Learning for Signal Processing</h3>
                  <p className="text-muted-foreground">
                    Developing neural network architectures for channel estimation, signal detection, and
                    resource allocation in wireless systems. Exploring physics-informed neural networks for
                    communication applications.
                  </p>
                </div>
              </div>
            </div>

            {/* ML/DL Research */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6 order-2 md:order-1">
                <div>
                  <h3 className="text-2xl font-bold mb-3">Machine Learning for Network Optimization</h3>
                  <p className="text-muted-foreground">
                    Applying reinforcement learning and federated learning to distributed network optimization
                    problems. Research includes spectrum sharing, interference management, and dynamic resource
                    allocation.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3">Edge Intelligence & Federated Learning</h3>
                  <p className="text-muted-foreground">
                    Developing distributed machine learning frameworks for edge computing environments. Focus on
                    privacy-preserving learning and communication-efficient algorithms for wireless networks.
                  </p>
                </div>
              </div>

              <div className="relative order-1 md:order-2">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663441141212/C8r6kMGBEFNKQ9BW2vJSVL/machine-learning-visualization-nKBnw6t7rw7yyxZbH4aHxZ.webp"
                  alt="Machine learning and deep learning visualization"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Publications Placeholder */}
            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-6">Recent Publications</h3>
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
                  <div>
                    <p className="font-semibold">Deep Learning-Based Channel Estimation for Massive MIMO Systems</p>
                    <p className="text-sm text-muted-foreground mt-1">IEEE Transactions on Communications, 2024</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                    <ExternalLink size={18} />
                  </Button>
                </div>

                <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
                  <div>
                    <p className="font-semibold">Federated Learning for Spectrum Sharing in 6G Networks</p>
                    <p className="text-sm text-muted-foreground mt-1">IEEE Journal on Selected Areas in Communications, 2024</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                    <ExternalLink size={18} />
                  </Button>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">Intelligent Reflecting Surfaces: Channel Estimation and Beamforming</p>
                    <p className="text-sm text-muted-foreground mt-1">IEEE Wireless Communications Letters, 2023</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                    <ExternalLink size={18} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-border">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
              <p className="text-lg text-muted-foreground">
                Interested in collaboration, research opportunities, or discussing infrastructure and wireless
                communications? I'd love to hear from you.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                <Mail size={18} />
                Send Email
              </Button>
              <Button variant="outline" className="border-accent text-accent hover:bg-secondary">
                Schedule a Call
              </Button>
            </div>

            <div className="flex justify-center gap-6 pt-8">
              <a
                href="#"
                className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-secondary rounded-lg hover:bg-secondary/80 hover:text-accent transition-smooth"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-secondary/30">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Professional Portfolio. All rights reserved.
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
