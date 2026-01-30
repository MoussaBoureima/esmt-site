import { X } from "lucide-react";
import React, { KeyboardEvent, useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";

interface TagInputProps {
  form: UseFormReturn<any>;
  name: string;
}

const TagInput: React.FC<TagInputProps> = ({ form, name }) => {
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const currentValue = form.getValues(name);
    if (typeof currentValue === "string") {
      setTags(currentValue.split(",").filter((tag) => tag.trim() !== ""));
    } else if (Array.isArray(currentValue)) {
      setTags(currentValue);
    }
  }, [form, name]);

  const addTag = (tag: string) => {
    if (tag.trim() !== "" && !tags.includes(tag.trim())) {
      const newTags = [...tags, tag.trim()];
      setTags(newTags);
      form.setValue(name, newTags);
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = tags.filter((tag) => tag !== tagToRemove);
    setTags(newTags);
    form.setValue(name, newTags);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(inputValue);
    }
  };

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            Liste des tags<span className="text-red-500">*</span>
          </FormLabel>
          <FormDescription>
            Séparer les tags par une virgule. Exemple: tag1, tag2, tag3
          </FormDescription>
          <FormControl className="bg-white">
            <div className="flex flex-wrap gap-2 p-2 bg-white border rounded-md">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1 px-2 py-1 text-sm bg-gray-200 rounded-full"
                >
                  {tag}
                  <X
                    size={14}
                    className="cursor-pointer"
                    onClick={() => removeTag(tag)}
                  />
                </span>
              ))}
              <Input
                type="text"
                value={inputValue}
                className="bg-white"
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Entrez un tag..."
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default TagInput;
