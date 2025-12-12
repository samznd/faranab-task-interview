import { Accordion } from '@/components/shared/accordion';

interface CategoryFilterProps {
  categories: string[];
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  /**
   * Whether the accordion is open by default
   * @default true
   */
  defaultOpen?: boolean;
}

export const CategoryFilter = ({
  categories,
  selectedCategories,
  onToggleCategory,
  defaultOpen = true,
}: CategoryFilterProps) => {
  const categoryCheckboxes = (
    <div className="flex flex-col gap-3">
      {categories.map((category) => {
        const isChecked = selectedCategories.includes(category);
        return (
          <label
            key={category}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
          >
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => onToggleCategory(category)}
              className="w-5 h-5 rounded border-gray-300 text-secondary focus:ring-2 focus:ring-secondary focus:ring-offset-2 cursor-pointer transition-colors"
            />
            <span className="flex-1 text-sm font-medium text-gray-900 capitalize group-hover:text-secondary transition-colors">
              {category}
            </span>
            {isChecked && (
              <svg
                className="w-5 h-5 text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </label>
        );
      })}
    </div>
  );

  const activeBadge =
    selectedCategories.length > 0 ? (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
        {selectedCategories.length} selected
      </span>
    ) : undefined;

  return (
    <Accordion
      title="Categories"
      defaultOpen={defaultOpen}
      badge={activeBadge}
    >
      {categoryCheckboxes}
    </Accordion>
  );
};

