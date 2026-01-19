import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Target, Plus, Search, Layers, ShieldCheck, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Methodology() {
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
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 border-b border-border">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] mb-12 text-primary">
              <span className="w-16 h-px bg-primary" />
              Our Methodology
            </div>
            <h1 className="font-serif text-6xl md:text-9xl font-bold leading-[0.85] mb-12 tracking-tighter">
              Process <br />
              <span className="italic font-normal text-muted-foreground/40">Engineered.</span>
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground max-w-2xl leading-snug mb-16 font-medium">
              We don't believe in magic. We believe in high-fidelity audits, continuous testing, and the relentless pursuit of workflow efficiency.
            </p>
          </motion.div>
        </div>
        <div className="absolute inset-0 grid-bg opacity-[0.03] pointer-events-none" />
      </section>

      {/* The 4-Step Cycle */}
      <section className="py-40 border-b border-border bg-muted/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div>
              <h2 className="font-serif text-5xl md:text-7xl font-bold mb-12 tracking-tighter leading-tight">
                The Continuous <br />Optimization Cycle.
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-12 max-w-xl">
                Unlike project-based work, our methodology is circular. As your platform evolves, we ensure that new features don't introduce old friction.
              </p>
            </div>
            <div className="space-y-12">
              {[
                {
                  step: "01",
                  icon: <Search className="w-10 h-10" />,
                  title: "Friction Audit",
                  desc: "We analyze heatmaps, session recordings, and support tickets to identify the 'hidden' bottlenecks in your platform's core workflows."
                },
                {
                  step: "02",
                  icon: <Layers className="w-10 h-10" />,
                  title: "Workflow Mapping",
                  desc: "We visualize every step of the user journey, stripping away unnecessary clicks and decision points to create a straight-line path to value."
                },
                {
                  step: "03",
                  icon: <Cpu className="w-10 h-10" />,
                  title: "Technical Execution",
                  desc: "We work directly in your codebase or with your engineers to implement high-impact UX improvements and structural optimizations."
                },
                {
                  step: "04",
                  icon: <ShieldCheck className="w-10 h-10" />,
                  title: "Performance Validation",
                  desc: "We measure the outcome against our baseline metrics. If it's not significantly faster or easier, we iterate until it is."
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 items-start group"
                >
                  <div className="text-xs font-black uppercase tracking-widest text-primary pt-2 group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <div>
                    <div className="text-primary mb-4">{item.icon}</div>
                    <h4 className="text-3xl font-serif font-bold mb-4">{item.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Advisory */}
      <section className="py-40 border-b border-border">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-5xl md:text-8xl font-bold mb-12 tracking-tighter">Embedded, not <br /><span className="italic font-normal opacity-40">External.</span></h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-16">
              Our methodology relies on being part of the team. We join your Standups, share your Slack channels, and commit to your Jira boards. This is how we ensure 100% alignment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-12 border border-border bg-card">
                <div className="font-serif text-4xl font-bold mb-4 italic">90%</div>
                <div className="text-xs font-black uppercase tracking-widest opacity-40">Async Focus</div>
              </div>
              <div className="p-12 border border-border bg-card">
                <div className="font-serif text-4xl font-bold mb-4 italic">24h</div>
                <div className="text-xs font-black uppercase tracking-widest opacity-40">Response Time</div>
              </div>
              <div className="p-12 border border-border bg-card">
                <div className="font-serif text-4xl font-bold mb-4 italic">1</div>
                <div className="text-xs font-black uppercase tracking-widest opacity-40">Critical Platform</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="max-w-2xl text-left">
            <h3 className="font-serif text-4xl md:text-6xl font-bold tracking-tighter mb-4">Ready for a <br />higher standard?</h3>
          </div>
          <Link href="/#pricing">
            <Button size="xl" variant="outline" className="rounded-none border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary h-20 px-12 group">
              Join the Retainer
              <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="py-24 border-t border-border bg-background">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary flex items-center justify-center">
              <Plus className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight uppercase">Northstar</span>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
            © 2026 Northstar Product Advisory
          </div>
        </div>
      </footer>
    </div>
  );
}