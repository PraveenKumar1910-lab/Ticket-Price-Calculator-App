import { ArrowLeft, MapPin, Star, Clock } from 'lucide-react';
import { museums } from '../data/museums';

interface MuseumSelectScreenProps {
  onSelect: (museumId: string) => void;
  onBack: () => void;
}

export default function MuseumSelectScreen({ onSelect, onBack }: MuseumSelectScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Select a Museum</h1>
            <p className="text-sm text-slate-500">Choose your destination</p>
          </div>
        </div>
      </div>

      {/* Museum Cards */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {museums.map((museum) => (
            <button
              key={museum.id}
              onClick={() => onSelect(museum.id)}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 text-left border border-slate-100 hover:border-indigo-200 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={museum.image}
                  alt={museum.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    4.8
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium">
                    <Clock className="w-3 h-3" />
                    Open Now
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">
                    {museum.name}
                  </h3>
                  <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                </div>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                  {museum.description}
                </p>

                {/* Prices */}
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="inline-flex items-center px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold">
                    Adult ${museum.adultPrice}
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold">
                    Child ${museum.childPrice}
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-xs font-semibold">
                    Senior ${museum.seniorPrice}
                  </span>
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 shadow-lg">
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
