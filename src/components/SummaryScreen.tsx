import { ArrowLeft, Check, MapPin, CalendarDays, User, Baby, Heart, ReceiptText, Sparkles, RotateCcw, Download } from 'lucide-react';
import { Museum, TicketSelection, PriceSummary } from '../types';

interface SummaryScreenProps {
  museum: Museum;
  selection: TicketSelection;
  priceSummary: PriceSummary;
  onBack: () => void;
  onReset: () => void;
}

export default function SummaryScreen({
  museum,
  selection,
  priceSummary,
  onBack,
  onReset,
}: SummaryScreenProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const ticketRows = [
    {
      label: 'Adult',
      icon: <User className="w-4 h-4 text-indigo-500" />,
      count: selection.adultCount,
      price: museum.adultPrice,
      subtotal: priceSummary.adultSubtotal,
      color: 'text-indigo-700',
      bg: 'bg-indigo-50',
    },
    {
      label: 'Child',
      icon: <Baby className="w-4 h-4 text-emerald-500" />,
      count: selection.childCount,
      price: museum.childPrice,
      subtotal: priceSummary.childSubtotal,
      color: 'text-emerald-700',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Senior',
      icon: <Heart className="w-4 h-4 text-amber-500" />,
      count: selection.seniorCount,
      price: museum.seniorPrice,
      subtotal: priceSummary.seniorSubtotal,
      color: 'text-amber-700',
      bg: 'bg-amber-50',
    },
  ].filter((row) => row.count > 0);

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
          <div>
            <h1 className="text-xl font-bold text-slate-800">Order Summary</h1>
            <p className="text-sm text-slate-500">Review your booking</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Success Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 shadow-xl shadow-green-500/30 mb-4">
            <Check className="w-8 h-8 text-white" strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Booking Summary</h2>
          <p className="text-slate-500 text-sm mt-1">Your ticket details are ready</p>
        </div>

        {/* Museum Info Card */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 mb-6">
          <div className="relative h-36 overflow-hidden">
            <img
              src={museum.image}
              alt={museum.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="p-5 -mt-8 relative">
            <div className="bg-white rounded-xl p-4 shadow-lg border border-slate-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{museum.name}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                    <CalendarDays className="w-3.5 h-3.5" />
                    {formatDate(selection.visitDate)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ticket Breakdown */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden mb-6">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
            <ReceiptText className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-800">Price Breakdown</h3>
          </div>

          <div className="divide-y divide-slate-100">
            {ticketRows.map((row) => (
              <div key={row.label} className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg ${row.bg} flex items-center justify-center`}>
                    {row.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 text-sm">{row.label} Ticket</p>
                    <p className="text-xs text-slate-400">
                      {row.count} × ${row.price.toFixed(2)}
                    </p>
                  </div>
                </div>
                <p className={`font-bold ${row.color}`}>${row.subtotal.toFixed(2)}</p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="bg-slate-50 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Subtotal ({priceSummary.totalTickets} tickets)</span>
              <span className="font-semibold text-slate-700">${priceSummary.grandTotal.toFixed(2)}</span>
            </div>

            {priceSummary.discount > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-emerald-600 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Group Discount (10%)
                </span>
                <span className="font-semibold text-emerald-600">-${priceSummary.discount.toFixed(2)}</span>
              </div>
            )}

            <div className="border-t-2 border-dashed border-slate-200 pt-3 flex items-center justify-between">
              <span className="text-lg font-bold text-slate-800">Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                ${priceSummary.finalTotal.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Ticket Visual */}
        <div className="relative bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 shadow-xl shadow-indigo-600/20 mb-8 overflow-hidden">
          {/* Ticket perforations */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-50" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 rounded-full bg-slate-50" />
          
          <div className="relative text-center text-white">
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-200 mb-1">Admission Ticket</p>
            <h4 className="text-xl font-bold mb-3">{museum.name}</h4>
            <div className="border-t border-dashed border-white/20 pt-3 flex items-center justify-center gap-6 text-sm">
              <div>
                <p className="text-indigo-200 text-xs">Date</p>
                <p className="font-semibold">{new Date(selection.visitDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <p className="text-indigo-200 text-xs">Tickets</p>
                <p className="font-semibold">{priceSummary.totalTickets}</p>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <p className="text-indigo-200 text-xs">Total</p>
                <p className="font-semibold">${priceSummary.finalTotal.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Decorative pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <svg viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="2" />
              <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="2" />
              <circle cx="50" cy="50" r="22" stroke="white" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onReset}
            className="flex-1 group flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] transition-all duration-300"
          >
            <Download className="w-4 h-4" />
            Book Now
          </button>
          <button
            onClick={onReset}
            className="flex-1 group flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300"
          >
            <RotateCcw className="w-4 h-4" />
            New Booking
          </button>
        </div>
      </div>
    </div>
  );
}
