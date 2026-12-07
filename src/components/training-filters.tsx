import {
  IT_OPTIONS,
  LEARNED_OPTONS,
  TItFilter,
  TLearnedFilter,
  TVerbFilter,
  VERB_OPTIONS,
} from '@/types/types';

interface TrainingFiltersProps {
  learnedFilter: TLearnedFilter;
  onLearnedFilterChange: (value: TLearnedFilter) => void;
  itFilter: TItFilter;
  onItFilterChange: (value: TItFilter) => void;
  verbFilter: TVerbFilter;
  onVerbFilterChange: (value: TVerbFilter) => void;
  toggleEngUkr: () => void;
  filteredWordsCount: number;
  engUkr: boolean;
}

const TrainingFilters = ({
  learnedFilter,
  onLearnedFilterChange,
  itFilter,
  onItFilterChange,
  verbFilter,
  onVerbFilterChange,
  filteredWordsCount,
  toggleEngUkr,
  engUkr,
}: TrainingFiltersProps) => {
  return (
    <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Training</h1>

      <div className="flex flex-wrap items-center gap-6 rounded-xl border border-gray-200 bg-white p-4">
        <div>
          <span className="font-semibold text-gray-900">Learned:</span>
          {LEARNED_OPTONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2"
            >
              <input
                type="radio"
                name="trainingLearnedFilter"
                checked={learnedFilter === option.value}
                onChange={() => onLearnedFilterChange(option.value)}
                className="h-5 w-5 cursor-pointer accent-yellow-500"
              />
              <span className="text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>

        <div>
          <span className="font-semibold text-gray-900">IT:</span>
          {IT_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2"
            >
              <input
                type="radio"
                name="trainingItFilter"
                checked={itFilter === option.value}
                onChange={() => onItFilterChange(option.value)}
                className="h-5 w-5 cursor-pointer accent-red-500"
              />
              <span className="text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>

        <div>
          <span className="font-semibold text-gray-900">IrrVerb:</span>
          {VERB_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2"
            >
              <input
                type="radio"
                name="trainingVerbFilter"
                checked={verbFilter === option.value}
                onChange={() => onVerbFilterChange(option.value)}
                className="h-5 w-5 cursor-pointer accent-green-500"
              />
              <span className="text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>

        <span className="text-sm text-gray-500">
          {filteredWordsCount} words
        </span>
      </div>

      <button
        type="button"
        onClick={toggleEngUkr}
        className="flex cursor-pointer flex-row items-center justify-center transition-all hover:scale-105 hover:text-black"
      >
        {engUkr ? 'Ukrainian → English' : 'English → Ukrainian'}
      </button>
    </div>
  );
};

export default TrainingFilters;
