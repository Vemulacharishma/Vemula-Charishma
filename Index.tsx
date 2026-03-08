import { DollarSign, Users, TrendingUp, Activity, Brain, Mail, Share2, Megaphone } from "lucide-react";
import heroBrain from "@/assets/hero-brain.png";
import StatCard from "@/components/StatCard";
import SalesChart from "@/components/SalesChart";
import ChannelPerformance from "@/components/ChannelPerformance";
import AiInsights from "@/components/AiInsights";
import CustomerBehavior from "@/components/CustomerBehavior";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 glass-panel sticky top-0 z-50">
        <div className="container flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-3">
            <Brain className="h-6 w-6 text-primary animate-pulse-glow" />
            <h1 className="text-lg font-display tracking-wider text-glow">MarketMind</h1>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="hidden sm:flex items-center gap-3 text-xs font-display uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> Email</span>
              <span className="flex items-center gap-1.5"><Share2 className="h-3.5 w-3.5" /> Social</span>
              <span className="flex items-center gap-1.5"><Megaphone className="h-3.5 w-3.5" /> Ads</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
              <span className="text-xs font-display text-primary">AI</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container relative flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <p className="text-xs font-display uppercase tracking-[0.3em] text-accent">AI-Powered Analytics</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
              Decode Your Market<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                With Intelligence
              </span>
            </h2>
            <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
              MarketMind uses advanced AI to analyze sales data, predict trends, and optimize your marketing strategy in real-time.
            </p>
          </div>
          <div className="flex-shrink-0 w-64 h-64 lg:w-80 lg:h-80 relative animate-float">
            <img src={heroBrain} alt="AI Brain analyzing data" className="w-full h-full object-cover rounded-2xl opacity-90" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container px-4 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Revenue" value="$128.4K" change="12.5% vs last month" changeType="up" icon={DollarSign} glowClass="glow-blue" />
          <StatCard title="Customers" value="8,942" change="8.2% growth" changeType="up" icon={Users} glowClass="glow-purple" />
          <StatCard title="Conversion" value="3.24%" change="0.4% improvement" changeType="up" icon={TrendingUp} glowClass="glow-cyan" />
          <StatCard title="Churn Rate" value="2.1%" change="0.3% increase" changeType="down" icon={Activity} glowClass="glow-blue" />
        </div>
      </section>

      {/* Charts */}
      <section className="container px-4 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SalesChart />
          <ChannelPerformance />
        </div>
      </section>

      {/* Bottom row */}
      <section className="container px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AiInsights />
          <CustomerBehavior />
        </div>
      </section>
    </div>
  );
};

export default Index;
