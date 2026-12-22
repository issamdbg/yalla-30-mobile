import { useState, useEffect } from 'react';
import { ChevronDown, RefreshCw, Check, AlignLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FilterState {
  budget: string[];
  cuisine: string[];
  dietary: string[];
  service: string[];
  feedback: string[];
  domain: string[];
  sort: string;
  openNow: boolean;
}

interface CategoryFiltersProps {
  activeCategory: string;
  onFilterChange: (filters: FilterState) => void;
}

const defaultFilters: FilterState = {
  budget: [],
  cuisine: [],
  dietary: [],
  service: [],
  feedback: [],
  domain: [],
  sort: 'recommended',
  openNow: false,
};


function MultiSelectDropdown({ label, options, selected, onChange }: { label: string, options: string[], selected: string[], onChange: (val: string[]) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOption = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter(item => item !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${selected.length > 0 ? 'bg-morocco-red text-white border-morocco-red' : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'}`}
      >
        {label}
        {selected.length > 0 && <span className="flex items-center justify-center w-5 h-5 text-[10px] bg-white text-morocco-red rounded-full">{selected.length}</span>}
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full left-0 mt-2 w-56 bg-gray-900 border border-gray-800 rounded-2xl shadow-xl z-50 overflow-hidden"
            >
              <div className="max-h-64 overflow-y-auto p-2 scrollbar-hide">
                {options.map(opt => (
                  <button
                    key={opt}
                    onClick={() => toggleOption(opt)}
                    className="flex items-center gap-3 w-full px-3 py-2 text-left rounded-lg hover:bg-white/5 transition-colors group"
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${selected.includes(opt) ? 'bg-morocco-red border-morocco-red' : 'border-gray-600 group-hover:border-gray-400'}`}>
                      {selected.includes(opt) && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className={`text-sm ${selected.includes(opt) ? 'text-white font-semibold' : 'text-gray-300 font-medium'}`}>{opt}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CategoryFilters({ activeCategory, onFilterChange }: CategoryFiltersProps) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  
  useEffect(() => {
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  }, [activeCategory]);

  const updateFilters = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  const hasActiveFilters = filters.budget.length > 0 || filters.cuisine.length > 0 || filters.dietary.length > 0 || filters.service.length > 0 || filters.feedback.length > 0 || filters.domain.length > 0 || filters.openNow || filters.sort !== 'recommended';

  return (
    <motion.div 
      animate={{ height: 'auto', opacity: 1 }}
      onAnimationComplete={() => {
        const el = document.getElementById('category-filter-container');
        if (el) el.style.overflow = 'visible';
      }}
      id="category-filter-container"
      exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
      className="w-full bg-gray-950/50 border-y border-white/5 backdrop-blur-md relative z-[100]"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
        
        {}
        {activeCategory === 'restaurant' && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-gray-500 font-black text-xs uppercase tracking-widest mr-2 flex items-center gap-2">
              <AlignLeft className="w-4 h-4" /> Filters
            </span>
            <MultiSelectDropdown 
              label="Budget" 
              options={['Low Budget ($)', 'Mid-Range ($$)', 'Fine Dining ($$$)']} 
              selected={filters.budget} 
              onChange={(val) => updateFilters('budget', val)} 
            />
            <MultiSelectDropdown 
              label="Cuisine Type" 
              options={['Moroccan', 'Italian', 'Asian', 'American', 'Mexican', 'International', 'Vegetarian']} 
              selected={filters.cuisine} 
              onChange={(val) => updateFilters('cuisine', val)} 
            />
            <MultiSelectDropdown 
              label="Dietary Options" 
              options={['Vegan', 'Vegetarian', 'Halal', 'Gluten-Free']} 
              selected={filters.dietary} 
              onChange={(val) => updateFilters('dietary', val)} 
            />
            <MultiSelectDropdown 
              label="Service Type" 
              options={['Takeaway', 'Delivery', 'Dine-In', 'Café/Lounge']} 
              selected={filters.service} 
              onChange={(val) => updateFilters('service', val)} 
            />
            <MultiSelectDropdown 
              label="Best Feedback" 
              options={['Top Rated', 'Most Visited', 'Most Reviewed']} 
              selected={filters.feedback} 
              onChange={(val) => updateFilters('feedback', val)} 
            />
          </div>
        )}

        {/* Company Filters */}
        {activeCategory === 'company' && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-gray-500 font-black text-xs uppercase tracking-widest mr-2 flex items-center gap-2">
              <AlignLeft className="w-4 h-4" /> Filters
            </span>
            <MultiSelectDropdown 
              label="Company Domain" 
              options={['IT & Software', 'Telecom', 'Tech', 'Real Estate', 'Logistics', 'Transport', 'Industry', 'Mining', 'Automotive', 'Energy', 'Agriculture', 'Construction', 'Consulting', 'Tourism']} 
              selected={filters.domain} 
              onChange={(val) => updateFilters('domain', val)} 
            />
          </div>
        )}

        {}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={filters.openNow} 
                  onChange={(e) => updateFilters('openNow', e.target.checked)} 
                />
                <div className={`w-10 h-6 outline-none rounded-full transition-colors ${filters.openNow ? 'bg-morocco-red' : 'bg-gray-700'}`}></div>
                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${filters.openNow ? 'translate-x-4' : ''}`}></div>
              </div>
              <span className={`text-sm font-bold ${filters.openNow ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'}`}>Open Now</span>
            </label>

            <div className="h-4 w-px bg-white/10"></div>

            <div className="flex items-center gap-3">
              <span className="text-gray-500 font-bold text-sm">Sort by:</span>
              <select 
                value={filters.sort}
                onChange={(e) => updateFilters('sort', e.target.value)}
                className="bg-transparent border-none text-white font-bold text-sm focus:ring-0 cursor-pointer hover:bg-white/5 rounded-lg px-2 py-1 transition-colors"
              >
                <option value="recommended" className="bg-gray-900">Recommended</option>
                <option value="highest_rated" className="bg-gray-900">⭐ Highest Rated</option>
                <option value="nearest" className="bg-gray-900">📍 Nearest to Me</option>
                <option value="trending" className="bg-gray-900">🔥 Trending This Week</option>
              </select>
            </div>
          </div>

          <button 
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${hasActiveFilters ? 'bg-white/5 text-white hover:bg-white/10' : 'opacity-0 pointer-events-none'}`}
          >
            <RefreshCw className="w-4 h-4" /> Reset Filters
          </button>
        </div>
      </div>
    </motion.div>
  );
}
