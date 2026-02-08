"use client"

import * as React from "react"
import { X, Check, ChevronsUpDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export interface Option {
  label: string
  value: string
}

interface MultiSelectProps {
  options: Option[]
  value: string[]
  onValueChange: (value: string[]) => void
  placeholder?: string
  maxCount?: number
  className?: string
  allSelectedLabel?: string
  disabled?: boolean
  defaultToAll?: boolean // <--- NOWY PROP
}

export function MultiSelect({
  options,
  value,
  onValueChange,
  placeholder = "Select options",
  maxCount = 2,
  className,
  allSelectedLabel = "All",
  disabled = false,
  defaultToAll = false, // <--- Domyślnie false, żeby nie psuć innych miejsc
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)

  const toggleOption = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue]
    onValueChange(newValue)
  }

  // Logika "Czy wszystko zaznaczone" teraz uwzględnia też pusty stan przy włączonym trybie defaultToAll
  const isAllSelected = 
    (options.length > 0 && value.length === options.length) || 
    (defaultToAll && value.length === 0);

  return (
    <Popover open={open && !disabled} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "w-full justify-between min-h-10 h-auto", 
            className,
            disabled && "opacity-50 cursor-not-allowed bg-muted"
          )}
        >
          <div className="flex flex-wrap gap-1 text-left">
            {/* Wyświetlamy badge jeśli coś jest wybrane LUB mamy tryb defaultToAll przy pustej liście */}
            {value.length > 0 || (defaultToAll && value.length === 0) ? (
              <>
                {isAllSelected && allSelectedLabel ? (
                  <Badge variant="secondary" className="mr-1">
                    {allSelectedLabel}
                  </Badge>
                ) : (
                  <>
                    {value.slice(0, maxCount).map((val) => (
                      <Badge key={val} variant="secondary" className="mr-1">
                        {options.find((o) => o.value === val)?.label}
                        <button
                          className={cn(
                            "ml-1 outline-none",
                            disabled && "pointer-events-none opacity-50"
                          )}
                          onClick={(e) => {
                            e.stopPropagation()
                            if (!disabled) toggleOption(val)
                          }}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                    {value.length > maxCount && (
                      <Badge variant="secondary">
                        +{value.length - maxCount}
                      </Badge>
                    )}
                  </>
                )}
              </>
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </div>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      {!disabled && (
        <PopoverContent className="w-50 p-0" align="start">
          <Command>
            <CommandInput placeholder="Search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {options.map((option) => {
                  const isSelected = value.includes(option.value);
                  return (
                    <CommandItem
                      key={option.value}
                      onSelect={() => toggleOption(option.value)}
                    >
                      <div
                        className={cn(
                          "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "opacity-50 [&_svg]:invisible"
                        )}
                      >
                        <Check className="h-4 w-4" />
                      </div>
                      <span>{option.label}</span>
                    </CommandItem>
                  )
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      )}
    </Popover>
  )
}