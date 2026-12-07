import {
  IT_OPTIONS,
  LEARNED_OPTONS,
  TDatePeriod,
  TItFilter,
  TLearnedFilter,
  TVerbFilter,
  VERB_OPTIONS,
} from '@/types/types';
import DateRangeFilter from './date-range-filter';

interface WordFiltersProps {
  learnedFilter: TLearnedFilter;
  onLearnedFilterChange: (value: TLearnedFilter) => void;
  itFilter: TItFilter;
  onItFilterChange: (value: TItFilter) => void;
  verbFilter: TVerbFilter;
  onVerbFilterChange: (value: TVerbFilter) => void;
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  period: TDatePeriod;
  onPeriodChange: (value: TDatePeriod) => void;
}

const WordFilters = ({
  learnedFilter,
  onLearnedFilterChange,
  itFilter,
  onItFilterChange,
  verbFilter,
  onVerbFilterChange,
  from,
  to,
  onFromChange,
  onToChange,
  period,
  onPeriodChange,
}: WordFiltersProps) => {
  return (
    <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-center">
      <div className="flex flex-wrap items-center gap-6 rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-gray-900">Learned:</span>

          {LEARNED_OPTONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name="learnedFilter"
                checked={learnedFilter === option.value}
                onChange={() => onLearnedFilterChange(option.value)}
                className="h-5 w-5 cursor-pointer accent-yellow-500"
              />
              <span className="text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-gray-900">IT:</span>
          {IT_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name="itFilter"
                checked={itFilter === option.value}
                onChange={() => onItFilterChange(option.value)}
                className="h-5 w-5 cursor-pointer accent-red-500"
              />
              <span className="text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-gray-900">IrrVerb:</span>

          {VERB_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name="verbFilter"
                checked={verbFilter === option.value}
                onChange={() => onVerbFilterChange(option.value)}
                className="h-5 w-5 cursor-pointer accent-green-500"
              />
              <span className="text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <DateRangeFilter
          from={from}
          period={period}
          to={to}
          onPeriodChange={onPeriodChange}
          onFromChange={onFromChange}
          onToChange={onToChange}
        />
      </div>
    </div>
  );
};

export default WordFilters;
