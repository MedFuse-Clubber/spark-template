import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Clock } from '@phosphor-icons/react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getTimeInZone, getDateInZone, getActualOffset, getTimeZoneInfo, isDateDifferent } from '@/lib/timeZones';

interface ZoneCardProps {
  timeZone: string;
  onRemove: () => void;
  onTimeClick: () => void;
  isReference?: boolean;
  customTime?: Date;
}

export function ZoneCard({ timeZone, onRemove, onTimeClick, isReference, customTime }: ZoneCardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const zoneInfo = getTimeZoneInfo(timeZone);

  useEffect(() => {
    if (!customTime) {
      const interval = setInterval(() => {
        setCurrentTime(new Date());
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [customTime]);

  const displayTime = customTime || currentTime;
  const time = getTimeInZone(timeZone, displayTime);
  const date = getDateInZone(timeZone, displayTime);
  const offset = getActualOffset(timeZone, displayTime);
  const dateDiff = isDateDifferent(timeZone, displayTime);

  const hour = new Date(displayTime.toLocaleString('en-US', { timeZone })).getHours();
  const isDaytime = hour >= 6 && hour < 18;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <Card 
        className={`relative p-6 transition-all duration-200 hover:shadow-lg ${
          isReference ? 'ring-2 ring-accent' : ''
        } ${isDaytime ? 'bg-gradient-to-br from-card to-accent/5' : 'bg-gradient-to-br from-card to-primary/5'}`}
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 opacity-0 hover:opacity-100 transition-opacity"
          onClick={onRemove}
        >
          <X className="h-4 w-4" />
        </Button>

        <div className="space-y-3">
          <div className="flex items-start justify-between pr-8">
            <div>
              <h3 className="zone-label text-lg font-medium text-foreground">
                {zoneInfo?.city || timeZone.split('/').pop()?.replace(/_/g, ' ')}
              </h3>
              <p className="text-sm text-muted-foreground">{zoneInfo?.country}</p>
            </div>
            {isReference && (
              <Badge variant="secondary" className="text-xs">
                Reference
              </Badge>
            )}
          </div>

          <div 
            className="cursor-pointer group"
            onClick={onTimeClick}
            role="button"
            tabIndex={0}
          >
            <motion.div
              key={time}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
              className="time-display text-4xl md:text-5xl font-bold text-foreground group-hover:text-primary transition-colors"
            >
              {time}
            </motion.div>
            <div className="flex items-center gap-2 mt-2">
              <Clock className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="text-sm text-muted-foreground">Click to convert</span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="time-display text-xs">
              {offset}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {date}
            </Badge>
            {dateDiff.different && (
              <Badge 
                variant={dateDiff.difference === 'tomorrow' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {dateDiff.difference === 'tomorrow' ? 'Tomorrow' : 'Yesterday'}
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
