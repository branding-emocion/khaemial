"use client";
import React, { useTransition } from "react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface Category {
  name: string;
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
  const [isPending, startTransition] = useTransition();

  const SelectComponent = () => (
    <Select
      value={selectedCategory}
      onValueChange={(value) =>
        startTransition(() => onSelectedCategory(value))
      }
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a category" />
      </SelectTrigger>
      <SelectContent>
        {categories.map((category) => (
          <SelectItem key={category.name} value={category.name}>
            {category.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  const ButtonRow = () => (
    <div className="flex gap-2">
      {categories.map((category) => (
        <Button
          key={category.name}
          variant="ghost"
          className={`
            whitespace-nowrap relative hover:bg-azul-dark hover:text-white transition-colors duration-300
            ${
              selectedCategory === category.name
                ? "text-azul-light font-medium after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-azul-light"
                : "text-muted-foreground"
            }`}
          onClick={() => onSelectedCategory(category.name)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );

  return (
    <>
      <div className="md:hidden">
        <SelectComponent />
      </div>
      <div className="hidden md:block">
        <ButtonRow />
      </div>
    </>
  );
}
