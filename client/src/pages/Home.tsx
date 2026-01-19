import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layout, Zap, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/minimalist_geometric_3d_abstract_background.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-none flex items-center justify-center">
              <Target className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight uppercase">Northstar</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            <a href="#process" className="hover:text-muted-foreground transition-colors">Process</a>
            <a href="#services" className="hover:text-muted-foreground transition-colors">Services</a>
            <a href="#pricing" className="hover:text-muted-foreground transition-colors">Pricing</a>
            <Button variant="outline" className="rounded-none border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              Contact Us
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-20 grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
          style={{ 
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10" />
        <div className="absolute inset-0 hero-texture pointer-events-none z-20" />
        
        <div className="container mx-auto px-6 relative z-30">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] mb-8 text-muted-foreground"
            >
              <span className="w-12 h-px bg-primary/30" />
              Product Advisory for B2B
            </motion.div>
            
            <h1 className="font-serif text-6xl md:text-9xl font-bold leading-[0.95] mb-8 tracking-tighter">
              The <span className="text-muted-foreground italic font-normal">Northstar</span> <br />
              Standard.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-12 font-medium">
              Continuous optimization for critical B2B platforms. We don't just advise; we take ownership of your product's evolution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
              <Button size="lg" className="rounded-none px-12 h-16 text-lg uppercase tracking-widest group bg-primary hover:bg-primary/90 transition-all duration-500 relative overflow-hidden">
                <span className="relative z-10">Scale Now</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
              </Button>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Single Retainer</span>
                <span className="text-2xl font-serif font-bold">$10k <span className="text-sm font-sans font-normal text-muted-foreground italic">/ month</span></span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="process" className="py-32 border-y border-border bg-muted/10 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-none blur-2xl group-hover:bg-primary/10 transition-colors duration-500" />
                <div className="aspect-[4/5] bg-card border border-border flex items-center justify-center p-16 relative overflow-hidden">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-full h-full border border-primary/20 bg-muted/50 p-12 flex flex-col justify-between relative z-10"
                  >
                    <div className="flex justify-between items-start">
                      <Layout className="w-12 h-12 text-primary" />
                      <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary animate-pulse" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-2 w-full bg-primary/10" />
                      <div className="h-2 w-5/6 bg-primary/10" />
                      <div className="h-2 w-4/6 bg-primary/10" />
                    </div>
                  </motion.div>
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 p-8">
                    <div className="text-[120px] font-serif font-bold text-primary/5 leading-none select-none">01</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <div className="relative z-10">
              <h2 className="font-serif text-5xl md:text-7xl font-bold mb-10 tracking-tighter leading-tight">
                Ownership of <br />
                <span className="italic font-normal">the outcome.</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-10">
                Agencies deliver files. We deliver improvements. By embedding our advisors within your product team, we identify friction points before they become technical debt.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: "Continuous", desc: "Daily workflow audits" },
                  { title: "Embedded", desc: "Working in your Slack/Jira" },
                  { title: "B2B Expert", desc: "Specialized in complexity" },
                  { title: "Process First", desc: "Fixing roots, not symptoms" }
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-1 h-4 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                      <h4 className="font-bold uppercase tracking-widest text-sm">{item.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-4">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tighter">Hyper-Focused.</h2>
              <p className="text-xl text-muted-foreground">We focus on one critical B2B platform at a time. This ensures our attention isn't divided and your results aren't diluted.</p>
            </div>
            <div className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4">
              Our Core Pillars
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-border">
            {[
              {
                icon: <Zap className="w-8 h-8" strokeWidth={1} />,
                title: "Efficiency",
                desc: "We analyze internal workflows to shave hours off routine tasks, turning clunky legacy systems into streamlined engines."
              },
              {
                icon: <Users className="w-8 h-8" strokeWidth={1} />,
                title: "Experience",
                desc: "B2B doesn't have to be boring. We bring consumer-grade UX standards to complex enterprise environments."
              },
              {
                icon: <Target className="w-8 h-8" strokeWidth={1} />,
                title: "Architecture",
                desc: "Beyond UI, we advise on the structural decisions that allow your product to scale without breaking the user's flow."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="p-16 border-r border-b border-border hover:bg-muted/30 transition-all duration-700 group relative"
              >
                <div className="mb-12 text-primary transform group-hover:scale-110 transition-transform duration-500">{service.icon}</div>
                <h3 className="text-2xl font-serif font-bold mb-6 group-hover:translate-x-2 transition-transform duration-500">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="pricing" className="py-40 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
           <div className="absolute inset-0 hero-texture" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-serif text-6xl md:text-9xl font-bold mb-12 text-primary-foreground tracking-tighter leading-none">
              Ready to <br />
              <span className="italic font-normal opacity-80">optimize?</span>
            </h2>
            <p className="text-2xl text-primary-foreground/70 mb-16 font-medium max-w-2xl mx-auto">
              Embed a world-class product advisor into your team for a flat monthly fee. No contracts, just results.
            </p>
            <Button size="xl" variant="outline" className="rounded-none px-20 h-24 text-2xl uppercase tracking-[0.2em] border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-700 font-bold group">
              Start Advisory
              <ArrowRight className="ml-4 w-8 h-8 group-hover:translate-x-4 transition-transform duration-500" />
            </Button>
          </motion.div>
        </div>
      </section>

      <footer className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-8 h-8" />
                <span className="font-serif text-3xl font-bold tracking-tighter uppercase">Northstar</span>
              </div>
              <p className="text-muted-foreground max-w-sm font-medium">
                Elevating the standard of B2B platform performance through continuous product advisory.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
              <div>
                <h5 className="font-bold uppercase tracking-widest text-xs mb-6">Platform</h5>
                <ul className="space-y-4 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">Process</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Services</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold uppercase tracking-widest text-xs mb-6">Social</h5>
                <ul className="space-y-4 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-border flex flex-col sm:flex-row justify-between gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
            <span>© 2026 Northstar Product Advisory</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-primary">Privacy Policy</a>
              <a href="#" className="hover:text-primary">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}