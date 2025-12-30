import { useState } from 'react';
import { useKV } from '@github/spark/hooks';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Clock } from '@phosphor-icons/react';
import { ZoneCard } from '@/components/ZoneCard';
import { ZoneSelector } from '@/components/ZoneSelector';
import { TimeConverterDialog } from '@/components/TimeConverterDialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { defaultTimeZones } from '@/lib/timeZones';
import { toast } from 'sonner';

function App() {
  const [selectedZones, setSelectedZones] = useKV<string[]>('selected-zones', defaultTimeZones);
  const [customTime, setCustomTime] = useState<Date | null>(null);
  const [referenceZone, setReferenceZone] = useState<string | null>(null);
  const [converterOpen, setConverterOpen] = useState(false);
  const [activeZone, setActiveZone] = useState<string | null>(null);

  const zones = selectedZones || defaultTimeZones;

  const handleAddZone = (timeZone: string) => {
    setSelectedZones((current) => {
      const zones = current || [];
      if (zones.includes(timeZone)) {
        toast.error('This time zone is already added');
        return zones;
      }
      return [...zones, timeZone];
    });
  };

  const handleRemoveZone = (timeZone: string) => {
    setSelectedZones((current) => {
      const zones = current || [];
      return zones.filter((tz) => tz !== timeZone);
    });
    if (referenceZone === timeZone) {
      setReferenceZone(null);
      setCustomTime(null);
    }
  };

  const handleTimeClick = (timeZone: string) => {
    setActiveZone(timeZone);
    setReferenceZone(timeZone);
    setConverterOpen(true);
  };

  const handleTimeSet = (date: Date) => {
    setCustomTime(date);
  };

  const handleResetTime = () => {
    setCustomTime(null);
    setReferenceZone(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-2 mb-8"
        >
          <div className="flex items-center gap-3">
            <Globe className="h-8 w-8 text-primary" weight="duotone" />
            <h1 className="text-4xl font-bold tracking-tight">World Clock</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Compare times across time zones and convert specific times instantly
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-6">
          <ZoneSelector onSelectZone={handleAddZone} selectedZones={zones} />
          {customTime && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2"
            >
              <div className="flex items-center gap-2 px-3 py-2 bg-accent/20 rounded-lg border border-accent">
                <Clock className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium">
                  Showing converted time
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={handleResetTime}>
                Reset to Now
              </Button>
            </motion.div>
          )}
        </div>

        <Separator className="my-6" />

        {zones.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <Globe className="h-20 w-20 text-muted-foreground mb-4" weight="duotone" />
            <h2 className="text-2xl font-semibold mb-2">No Time Zones Added</h2>
            <p className="text-muted-foreground mb-6 max-w-md">
              Add time zones to start comparing times across the world. Here are some popular ones to get started:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {['America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney'].map((tz) => (
                <Button
                  key={tz}
                  variant="outline"
                  onClick={() => handleAddZone(tz)}
                >
                  {tz.split('/').pop()?.replace(/_/g, ' ')}
                </Button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {zones.map((zone) => (
                <ZoneCard
                  key={zone}
                  timeZone={zone}
                  onRemove={() => handleRemoveZone(zone)}
                  onTimeClick={() => handleTimeClick(zone)}
                  isReference={referenceZone === zone}
                  customTime={customTime || undefined}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <TimeConverterDialog
        open={converterOpen}
        onOpenChange={setConverterOpen}
        referenceZone={activeZone || zones[0]}
        onTimeSet={handleTimeSet}
      />
    </div>
  );
}

export default App;