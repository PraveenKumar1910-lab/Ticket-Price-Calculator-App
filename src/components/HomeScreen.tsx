import { Ticket, ArrowRight, MapPin, Users, Calculator } from 'lucide-react';

interface HomeScreenProps {
  onGetStarted: () => void;
}

export default function HomeScreen({ onGetStarted }: HomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-6 py-16 text-center">
          {/* Logo */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-2xl shadow-orange-500/30 mb-8 ring-4 ring-white/10">
            <Ticket className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Museum Ticket
            <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              Price Calculator
            </span>
          </h1>

          <p className="text-lg text-indigo-200/80 mb-10 max-w-md mx-auto leading-relaxed">
            Calculate your museum visit costs instantly. Select your tickets, choose quantities, and get your total in seconds.
          </p>

          <button
            onClick={onGetStarted}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-indigo-950 font-semibold text-lg rounded-2xl shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl font-bold text-slate-800 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: 'Choose Museum',
                desc: 'Browse and select from our curated list of world-class museums.',
                color: 'from-blue-500 to-cyan-500',
                shadow: 'shadow-blue-500/20',
                step: '1',
              },
              {
                icon: Users,
                title: 'Select Tickets',
                desc: 'Pick ticket types and quantities for adults, children, and seniors.',
                color: 'from-violet-500 to-purple-500',
                shadow: 'shadow-violet-500/20',
                step: '2',
              },
              {
                icon: Calculator,
                title: 'View Total',
                desc: 'Get instant price calculation with group discounts applied automatically.',
                color: 'from-amber-500 to-orange-500',
                shadow: 'shadow-amber-500/20',
                step: '3',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="relative bg-slate-50 rounded-2xl p-6 text-center hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100"
              >
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-indigo-950 text-white text-sm font-bold flex items-center justify-center">
                  {feature.step}
                </div>
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg ${feature.shadow} mb-4`}
                >
                  <feature.icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
