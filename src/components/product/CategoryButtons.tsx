import { Button } from "../ui/button";

interface Category {
  id: string;
  label: string;
}

interface CategoryButtonsProps {
  categories: Category[];
  selectedCategory: string;
  onSelectedCategory: (id: string) => void;
}

export default function CategoryButtons({
  categories,
  selectedCategory,
  onSelectedCategory,
}: CategoryButtonsProps) {
  return (
    <div className="flex gap-2">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant="ghost"
          className={`
            whitespace-nowrap relative
            ${
            selectedCategory === category.id
                ? "text-primary font-medium after:absolute after:bottom-[-9px] after:left-0 after:right-0 after:h-[2px] after:bg-azul"
                : "text-muted-foreground"
            }`}
          onClick={() => onSelectedCategory(category.id)}
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
}
