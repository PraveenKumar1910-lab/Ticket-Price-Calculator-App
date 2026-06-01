import { ArrowLeft, ArrowRight, User, Baby, Heart, CalendarDays, AlertCircle, Sparkles } from 'lucide-react';
import { Museum, TicketSelection, PriceSummary } from '../types';
import TicketCounter from './TicketCounter';

interface TicketScreenProps {
  museum: Museum;
  selection: TicketSelection;
  priceSummary: PriceSummary;
  errors: Record<string, string>;
  onUpdateCount: (type: 'adultCount' | 'childCount' | 'seniorCount', delta: number) => void;
  onDateChange: (date: string) => void;
  onProceed: () => void;
  onBack: () => void;
}

export default function TicketScreen({
  museum,
  selection,
  priceSummary,
  errors,
  onUpdateCount,
  onDateChange,
  onProceed,
  onBack,
}: TicketScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-slate-800 truncate">{museum.name}</h1>
            <p className="text-sm text-slate-500">Select your tickets</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8 pb-36">
        {/* Museum Preview Card */}
        <div className="relative rounded-2xl overflow-hidden mb-8 shadow-md">
          <img
            src={museum.image}
            alt={museum.name}
            className="w-full h-40 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <h2 className="text-white font-bold text-lg">{museum.name}</h2>
            <p className="text-white/70 text-sm">{museum.description}</p>
          </div>
        </div>

        {/* Visit Date */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
            <CalendarDays className="w-4 h-4 text-indigo-500" />
            Visit Date
          </label>
          <input
            type="date"
            value={selection.visitDate}
            onChange={(e) => onDateChange(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className={`w-full px-4 py-3 rounded-xl border-2 text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all ${
              errors.date ? 'border-red-300 focus:border-red-400' : 'border-slate-200 focus:border-indigo-400'
            }`}
          />
          {errors.date && (
            <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.date}
            </p>
          )}
        </div>

        {/* Ticket Counters */}
        <div className="space-y-4 mb-6">
          <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Ticket Categories
          </h3>

          <TicketCounter
            label="Adult"
            sublabel="Ages 18-64"
            price={museum.adultPrice}
            count={selection.adultCount}
            icon={<User className="w-6 h-6 text-indigo-600" />}
            colorClass="text-indigo-600"
            bgClass="bg-indigo-100"
            onIncrement={() => onUpdateCount('adultCount', 1)}
            onDecrement={() => onUpdateCount('adultCount', -1)}
          />

          <TicketCounter
            label="Child"
            sublabel="Ages 3-17"
            price={museum.childPrice}
            count={selection.childCount}
            icon={<Baby className="w-6 h-6 text-emerald-600" />}
            colorClass="text-emerald-600"
            bgClass="bg-emerald-100"
            onIncrement={() => onUpdateCount('childCount', 1)}
            onDecrement={() => onUpdateCount('childCount', -1)}
          />

          <TicketCounter
            label="Senior"
            sublabel="Ages 65+"
            price={museum.seniorPrice}
            count={selection.seniorCount}
            icon={<Heart className="w-6 h-6 text-amber-600" />}
            colorClass="text-amber-600"
            bgClass="bg-amber-100"
            onIncrement={() => onUpdateCount('seniorCount', 1)}
            onDecrement={() => onUpdateCount('seniorCount', -1)}
          />

          {errors.tickets && (
            <p className="text-sm text-red-500 flex items-center gap-1 bg-red-50 px-4 py-2.5 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errors.tickets}
            </p>
          )}
        </div>

        {/* Group Discount Info */}
        <div className="bg-gradient-to-r from-violet-50 to-indigo-50 rounded-xl p-4 border border-indigo-100 mb-6">
          <p className="text-sm text-indigo-700 font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Group Discount: 10% off when you buy 5 or more tickets!
          </p>
          {priceSummary.totalTickets >= 5 && (
            <p className="text-xs text-indigo-500 mt-1 ml-6">
              ✓ Discount applied! You save ${priceSummary.discount.toFixed(2)}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/90 backdrop-blur-xl border-t border-slate-200/60">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">Estimated Total</p>
            <p className="text-2xl font-bold text-slate-800">
              ${priceSummary.finalTotal.toFixed(2)}
              {priceSummary.totalTickets > 0 && (
                <span className="text-sm font-normal text-slate-400 ml-2">
                  ({priceSummary.totalTickets} ticket{priceSummary.totalTickets !== 1 ? 's' : ''})
                </span>
              )}
            </p>
          </div>
          <button
            onClick={onProceed}
            className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-105 transition-all duration-300"
          >
            Review
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
