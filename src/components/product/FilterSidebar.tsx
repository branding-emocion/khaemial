import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

interface Filter {
  id: string;
  name: string;
}

interface FilterCategory {
  id: string;
  name: string;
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
        {filterCategories.map((group) => (
          <AccordionItem value={group.id} key={group.id}>
            <AccordionTrigger>{group.name}</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-1">
                {group.filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => onFilterChange(group.id, filter.name)}
                    className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                      selectedFilters[group.id] === filter.name
                        ? "bg-azul text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {filter.name}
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
