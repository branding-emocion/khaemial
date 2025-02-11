import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

interface Filter {
  id: string;
  label: string;
}

interface FilterCategory {
  id: string;
  label: string;
  filters: Filter[];
}

interface AccordionItemProps {
  filterCategories: FilterCategory[];
  selectedFilters: Record<string, string | null>;
  onFilterChange: (category: string, value: string) => void;
}

export default function FilterSidebar({
  filterCategories,
  selectedFilters,
  onFilterChange,
}: AccordionItemProps) {
  return (
    <aside className="space-y-6">
      <div className="font-medium text-lg">Filtros</div>
      <Accordion type="multiple" className="w-full">
        {filterCategories.map((category) => (
          <AccordionItem value={category.id} key={category.id}>
            <AccordionTrigger>{category.label}</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-1">
                {category.filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => onFilterChange(category.id, filter.label)}
                    className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                      selectedFilters[category.id] === filter.label
                        ? "bg-azul text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </aside>
  );
}
