import { motion } from "framer-motion";
import { ArrowRight, Layout, Zap, Users, Target, Menu, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImg from "@assets/generated_images/minimalist_high-end_office_interior_3d_render.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 bg-primary flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                <Plus className="text-primary-foreground w-6 h-6" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight uppercase">Northstar</span>
            </div>
          </Link>
          <div className="hidden lg:flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.3em]">
            <Link href="/#about" className="hover-underline-animation">The Advisor</Link>
            <Link href="/#services" className="hover-underline-animation">Optimization</Link>
            <Link href="/#pricing" className="hover-underline-animation">Retainer</Link>
            <Button variant="outline" className="rounded-none border-primary px-8 h-12 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              Connect
            </Button>
          </div>
          <div className="lg:hidden">
            <Menu className="w-8 h-8" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 z-10"
            >
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] mb-12 text-primary">
                <span className="w-16 h-px bg-primary" />
                Continuous Optimization
              </div>
              <h1 className="font-serif text-7xl md:text-[11rem] font-bold leading-[0.85] mb-12 tracking-tighter">
                Outcome <br />
                <span className="italic font-normal text-muted-foreground/40">Ownership.</span>
              </h1>
              <p className="text-2xl md:text-3xl text-muted-foreground max-w-xl leading-snug mb-16 font-medium">
                We take full responsibility for improving your critical B2B platform. No hand-offs, just continuous performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-10 items-start sm:items-center">
                <Button size="xl" className="rounded-none px-16 h-20 text-xl uppercase tracking-[0.2em] group bg-primary hover:bg-primary/90 transition-all duration-500">
                  Join Retainer
                  <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Button>
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Fixed Monthly</div>
                  <div className="text-3xl font-serif font-bold">$10,000</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative hidden lg:block"
            >
              <div className="aspect-[3/4] overflow-hidden grayscale border border-border">
                <img src={heroImg} alt="Modern Office" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-background border border-border p-8 hidden xl:flex flex-col justify-end">
                <div className="text-4xl font-serif font-bold italic text-primary">Advisory</div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute inset-0 grid-bg opacity-[0.03] pointer-events-none" />
      </section>

      {/* Philosophy Section */}
      <section id="about" className="py-40 bg-muted/20 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h2 className="font-serif text-5xl md:text-8xl font-bold mb-12 tracking-tighter leading-tight">
              We fix what <br /> agencies leave behind.
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Most teams are focused on the next feature. We are focused on the current friction. We embed ourselves with your engineers to optimize every workflow until it's invisible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-border bg-background">
            {[
              { title: "Continuous", desc: "No projects, only progress." },
              { title: "B2B Specialist", desc: "Navigating complex workflows." },
              { title: "Embedded", desc: "Direct Slack & Jira access." },
              { title: "Direct Execution", desc: "We build, we don't just talk." }
            ].map((item, i) => (
              <div key={i} className="p-12 border-r last:border-r-0 border-b lg:border-b-0 border-border group hover:bg-primary hover:text-primary-foreground transition-all duration-500">
                <div className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-primary group-hover:text-primary-foreground/60 transition-colors">0{i+1}</div>
                <h4 className="text-xl font-serif font-bold mb-4">{item.title}</h4>
                <p className="text-sm opacity-60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* optimization Section */}
      <section id="services" className="py-40 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-24 items-start">
            <div className="lg:w-1/3 sticky top-32">
              <div className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-8">Optimization</div>
              <h3 className="font-serif text-5xl md:text-6xl font-bold mb-8 tracking-tighter leading-none">The Platform Standard.</h3>
              <p className="text-muted-foreground mb-12 font-medium">We audit, optimize, and maintain the critical core of your B2B platform.</p>
              <Link href="/methodology">
                <Button variant="outline" className="rounded-none border-primary px-12 h-14 uppercase tracking-widest text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                  View Methodology
                </Button>
              </Link>
            </div>
            
            <div className="lg:w-2/3 space-y-32">
              {[
                {
                  icon: <Zap className="w-12 h-12" />,
                  title: "Workflow Fluidity",
                  desc: "We mapping every user journey to find hidden friction. We optimize for speed-to-value, ensuring internal users and B2B customers can perform complex tasks with zero cognitive load."
                },
                {
                  icon: <Layout className="w-12 h-12" />,
                  title: "Interface Precision",
                  desc: "Clean, industrial-grade UI that doesn't sacrifice power for simplicity. We create design systems that are as scalable as your codebase."
                },
                {
                  icon: <Users className="w-12 h-12" />,
                  title: "Team Integration",
                  desc: "We don't work in a vacuum. We collaborate directly with your product managers and developers to ensure our optimizations are technically sound and strategically aligned."
                }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="mb-8 text-primary flex items-center gap-6">
                    {service.icon}
                    <div className="h-px flex-1 bg-border group-hover:bg-primary transition-colors" />
                  </div>
                  <h4 className="font-serif text-4xl md:text-5xl font-bold mb-6 tracking-tighter">{service.title}</h4>
                  <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Retainer Section */}
      <section id="pricing" className="py-40 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.5em] mb-12 text-primary-foreground/60">The Advisory Retainer</div>
              <h2 className="font-serif text-6xl md:text-[10rem] font-bold mb-12 tracking-tighter leading-[0.85]">
                One <br />
                <span className="italic font-normal opacity-40">Flat Fee.</span>
              </h2>
            </div>
            <div className="bg-background text-foreground p-16 border border-border relative">
              <div className="absolute top-0 right-0 p-8 text-xs font-black uppercase tracking-[0.2em] opacity-20">2026 Season</div>
              <h3 className="font-serif text-4xl font-bold mb-8 italic">Continuous Product Advisory</h3>
              <p className="text-muted-foreground mb-12 text-lg font-medium leading-relaxed">
                Unlock a world-class product advisor embedded in your team. Focus on one critical platform, continuous optimization, and zero overhead.
              </p>
              <div className="flex flex-col gap-6 mb-16">
                {["Single focus on one critical platform", "Unlimited optimizations & iterations", "Daily async collaboration", "Weekly strategy syncs", "Pause or cancel anytime"].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest">
                    <div className="w-2 h-2 bg-primary" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-border pt-12">
                <div className="text-4xl font-serif font-bold">$10,000 <span className="text-sm font-sans font-normal opacity-40">/ mo</span></div>
                <Button size="lg" className="rounded-none px-12 h-16 uppercase tracking-[0.2em] font-bold">Inquire</Button>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[80%] h-full grid-bg opacity-[0.05] pointer-events-none rotate-12 -mr-40" />
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-border bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-20 mb-32">
            <div className="max-w-md">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 bg-primary flex items-center justify-center">
                  <Plus className="text-primary-foreground w-5 h-5" />
                </div>
                <span className="font-serif text-2xl font-bold tracking-tight uppercase">Northstar</span>
              </div>
              <p className="text-muted-foreground font-medium leading-relaxed">
                Elevating B2B platforms through outcome-focused product advisory and continuous workflow optimization.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-24">
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-primary">Office</h5>
                <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                  <li><Link href="/methodology" className="hover:text-primary transition-colors">Methodology</Link></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Case Studies</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Newsletter</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-primary">Social</h5>
                <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                  <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Layers</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-border flex flex-col sm:flex-row justify-between gap-8 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
            <span>© 2026 Northstar Product Advisory</span>
            <div className="flex gap-12">
              <a href="#" className="hover:text-primary">Legal</a>
              <a href="#" className="hover:text-primary">Privacy</a>
              <a href="#" className="hover:text-primary italic">Est. 2024</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}