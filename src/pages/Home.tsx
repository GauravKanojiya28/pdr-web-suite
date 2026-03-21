import React, { useEffect, useState } from 'react';
import { 
  Trophy, 
  Target, 
  Heart, 
  ChevronRight, 
  Calendar, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Users,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Charity } from '@/types/database';

// Mock seed data for charities based on database.ts schema
const SEED_CHARITIES: Charity[] = [
  {
    id: '1',
    name: 'Green Fairways Foundation',
    description: 'Promoting youth development through the game of golf and sustainable course management.',
    image_url: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=2070&auto=format&fit=crop',
    featured: 1,
    website_url: 'https://example.org',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Caddies for a Cause',
    description: 'Supporting professional caddies during off-seasons and medical emergencies.',
    image_url: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop',
    featured: 0,
    website_url: 'https://example.org',
    created_at: new Date().toISOString()
  }
];

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <div 
    className="group p-8 rounded-3xl bg-secondary/50 border border-border/50 hover:bg-secondary/80 hover:border-primary/30 transition-all duration-300 animate-in fade-in slide-in-from-bottom-8 fill-mode-both"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      <Icon className="w-7 h-7 text-primary" />
    </div>
    <h3 className="text-2xl font-display font-bold mb-3">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

const DrawStep = ({ number, title, description, delay }: { number: string, title: string, description: string, delay: number }) => (
  <div 
    className="relative flex flex-col items-center text-center p-6 animate-in fade-in slide-in-from-bottom-8 fill-mode-both"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-display font-bold flex items-center justify-center mb-4 text-xl shadow-lg shadow-primary/20">
      {number}
    </div>
    <h4 className="text-xl font-bold mb-2">{title}</h4>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

export const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const featuredCharity = SEED_CHARITIES.find(c => c.featured === 1) || SEED_CHARITIES[0];

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://v3b.fal.media/files/b/0a930ff9/pe--9GebG8g7rUU0CiYBf_XnvtVzPn.png" 
            alt="Golf Hero" 
            className="w-full h-full object-cover scale-105 animate-in fade-in zoom-in-105 duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-20 px-4 pt-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Now Live: Monthly Draws for Charities</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Play. Give. <br />
            <span className="text-primary italic">Win.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            The world's first subscription platform for golfers that gives back. 
            Track your progress, support local charities, and enter massive monthly prize draws.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
            <Button size="xl" className="w-full sm:w-auto text-lg px-10 rounded-full group">
              Join the Community
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="xl" variant="outline" className="w-full sm:w-auto text-lg px-10 rounded-full backdrop-blur-md bg-background/20">
              How it Works
            </Button>
          </div>

          {/* Current Prize Pool Floating Banner */}
          <div className="mt-20 max-w-lg mx-auto p-[1px] rounded-3xl bg-gradient-to-r from-primary/50 via-primary to-primary/50 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500 shadow-2xl shadow-primary/20">
            <div className="bg-background/95 backdrop-blur-xl rounded-[23px] px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-1">Current Prize Pool</p>
                <h3 className="text-4xl font-display font-black text-primary">$25,000.00</h3>
              </div>
              <div className="h-px w-full md:h-12 md:w-px bg-border/50" />
              <div className="text-right flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-[10px] font-bold overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                    +4k
                  </div>
                </div>
                <p className="text-sm font-medium">Joined this month</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Elevate Your Game</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              More than just a subscription. We've built the ultimate ecosystem for the modern golfer.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Target}
              title="Score Tracking"
              description="Record your rounds, analyze your stats, and see your handicap improve with our intuitive tracking tools."
              delay={100}
            />
            <FeatureCard 
              icon={Trophy}
              title="Monthly Draws"
              description="Every subscription gives you entries into our monthly prize pool. Match 3, 4, or 5 numbers to win big."
              delay={200}
            />
            <FeatureCard 
              icon={Heart}
              title="Charity Impact"
              description="A minimum of 10% of every subscription goes directly to your chosen golf-related charity. Play for a purpose."
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* Draw Mechanics Section */}
      <section className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-background/60 backdrop-blur-md rounded-[3rem] p-8 md:p-16 border border-border/50">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 px-4 py-1 rounded-full border-primary/30 text-primary">Monthly Draw</Badge>
              <h2 className="text-4xl font-display font-bold mb-4">How it Works</h2>
              <p className="text-muted-foreground">Simple mechanics, life-changing impact.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connector lines for desktop */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-border to-transparent" />
              
              <DrawStep 
                number="1"
                title="Subscribe"
                description="Join the community for as little as $15/month."
                delay={100}
              />
              <DrawStep 
                number="2"
                title="Select Charity"
                description="Choose where your impact goes (min 10%)."
                delay={200}
              />
              <DrawStep 
                number="3"
                title="Enter Draw"
                description="You're automatically entered into the monthly prize pool."
                delay={300}
              />
            </div>

            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: '5 Matches', prize: '60% of Pool' },
                { label: '4 Matches', prize: '30% of Pool' },
                { label: '3 Matches', prize: '10% of Pool' }
              ].map((tier, i) => (
                <div key={i} className="bg-secondary/50 rounded-2xl p-6 text-center border border-border/50 group hover:border-primary/40 transition-colors">
                  <p className="text-xs uppercase font-bold text-muted-foreground mb-2">{tier.label}</p>
                  <p className="text-2xl font-display font-black text-foreground group-hover:text-primary transition-colors">{tier.prize}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Charity Spotlight */}
      <section className="py-24 container px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group animate-in fade-in slide-in-from-left-8 duration-1000">
            <img 
              src={featuredCharity.image_url} 
              alt={featuredCharity.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-background/20 backdrop-blur-xl rounded-2xl border border-white/10">
              <p className="text-sm font-bold text-primary mb-1 uppercase tracking-wider">Featured Charity</p>
              <h3 className="text-2xl font-display font-bold">{featuredCharity.name}</h3>
            </div>
          </div>
          
          <div className="animate-in fade-in slide-in-from-right-8 duration-1000">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Changing the Game, <br />One Round at a Time</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every month, we spotlight a charity making a real difference in the golf community. 
              {featuredCharity.description}
            </p>
            
            <div className="space-y-6 mb-10">
              {[
                { icon: ShieldCheck, text: "Direct transparency in fund allocation" },
                { icon: Users, text: "Community-driven charity selection" },
                { icon: TrendingUp, text: "Scaled impact as we grow together" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full">Support this Charity</Button>
              <Button size="lg" variant="ghost" className="rounded-full group">
                View All Charities
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 container px-4 mb-20">
        <div className="w-full rounded-[3rem] bg-primary p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-display font-black text-primary-foreground mb-6">Ready to join the <br />next generation?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10">
              Join thousands of golfers who are already making an impact. Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" variant="secondary" className="w-full sm:w-auto text-lg px-12 rounded-full font-bold">
                Get Started Now
              </Button>
              <Button size="xl" variant="outline" className="w-full sm:w-auto text-lg px-12 rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
