import { useState } from 'react';
import { Plus, MagnifyingGlass } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { timeZones } from '@/lib/timeZones';

interface ZoneSelectorProps {
  onSelectZone: (timeZone: string) => void;
  selectedZones: string[];
}

export function ZoneSelector({ onSelectZone, selectedZones }: ZoneSelectorProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (value: string) => {
    onSelectZone(value);
    setOpen(false);
  };

  const availableZones = timeZones.filter(tz => !selectedZones.includes(tz.value));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button className="w-full md:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          Add Time Zone
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search time zones..." />
          <CommandList>
            <CommandEmpty>No time zone found.</CommandEmpty>
            <CommandGroup>
              {availableZones.map((zone) => (
                <CommandItem
                  key={zone.value}
                  value={zone.label}
                  onSelect={() => handleSelect(zone.value)}
                  className="cursor-pointer"
                >
                  <div className="flex flex-col">
                    <span className="font-medium">{zone.city}</span>
                    <span className="text-sm text-muted-foreground">
                      {zone.country} • {zone.offset}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
