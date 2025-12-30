import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Clock } from '@phosphor-icons/react';

interface TimeConverterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  referenceZone: string;
  onTimeSet: (date: Date) => void;
}

export function TimeConverterDialog({
  open,
  onOpenChange,
  referenceZone,
  onTimeSet,
}: TimeConverterDialogProps) {
  const [hours, setHours] = useState('12');
  const [minutes, setMinutes] = useState('00');
  const [period, setPeriod] = useState<'AM' | 'PM'>('PM');

  const handleSetTime = () => {
    let hour = parseInt(hours);
    if (period === 'PM' && hour !== 12) {
      hour += 12;
    } else if (period === 'AM' && hour === 12) {
      hour = 0;
    }

    const now = new Date();
    const newDate = new Date(
      now.toLocaleString('en-US', { timeZone: referenceZone })
    );
    newDate.setHours(hour, parseInt(minutes), 0, 0);

    onTimeSet(newDate);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Set Time for Conversion
          </DialogTitle>
          <DialogDescription>
            Set a specific time to see the equivalent in all time zones
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Label htmlFor="hours">Hours</Label>
              <Input
                id="hours"
                type="number"
                min="1"
                max="12"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="time-display text-2xl text-center"
              />
            </div>
            <div className="text-2xl font-bold pt-6">:</div>
            <div className="flex-1">
              <Label htmlFor="minutes">Minutes</Label>
              <Input
                id="minutes"
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value.padStart(2, '0'))}
                className="time-display text-2xl text-center"
              />
            </div>
            <div className="flex-1 pt-6">
              <div className="flex flex-col gap-1">
                <Button
                  variant={period === 'AM' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPeriod('AM')}
                >
                  AM
                </Button>
                <Button
                  variant={period === 'PM' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPeriod('PM')}
                >
                  PM
                </Button>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSetTime} className="flex-1">
              Convert Time
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                onTimeSet(new Date());
                onOpenChange(false);
              }}
            >
              Reset to Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
