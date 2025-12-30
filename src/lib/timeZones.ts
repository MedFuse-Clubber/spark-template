export interface TimeZoneInfo {
  value: string;
  label: string;
  offset: string;
  city: string;
  country: string;
}

export const timeZones: TimeZoneInfo[] = [
  { value: 'Pacific/Midway', label: 'Midway Island (UTC-11:00)', offset: '-11:00', city: 'Midway Island', country: 'USA' },
  { value: 'Pacific/Honolulu', label: 'Honolulu (UTC-10:00)', offset: '-10:00', city: 'Honolulu', country: 'USA' },
  { value: 'America/Anchorage', label: 'Anchorage (UTC-09:00)', offset: '-09:00', city: 'Anchorage', country: 'USA' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (UTC-08:00)', offset: '-08:00', city: 'Los Angeles', country: 'USA' },
  { value: 'America/Tijuana', label: 'Tijuana (UTC-08:00)', offset: '-08:00', city: 'Tijuana', country: 'Mexico' },
  { value: 'America/Denver', label: 'Denver (UTC-07:00)', offset: '-07:00', city: 'Denver', country: 'USA' },
  { value: 'America/Phoenix', label: 'Phoenix (UTC-07:00)', offset: '-07:00', city: 'Phoenix', country: 'USA' },
  { value: 'America/Mazatlan', label: 'Mazatlan (UTC-07:00)', offset: '-07:00', city: 'Mazatlan', country: 'Mexico' },
  { value: 'America/Chicago', label: 'Chicago (UTC-06:00)', offset: '-06:00', city: 'Chicago', country: 'USA' },
  { value: 'America/Mexico_City', label: 'Mexico City (UTC-06:00)', offset: '-06:00', city: 'Mexico City', country: 'Mexico' },
  { value: 'America/Regina', label: 'Regina (UTC-06:00)', offset: '-06:00', city: 'Regina', country: 'Canada' },
  { value: 'America/Guatemala', label: 'Guatemala City (UTC-06:00)', offset: '-06:00', city: 'Guatemala City', country: 'Guatemala' },
  { value: 'America/New_York', label: 'New York (UTC-05:00)', offset: '-05:00', city: 'New York', country: 'USA' },
  { value: 'America/Toronto', label: 'Toronto (UTC-05:00)', offset: '-05:00', city: 'Toronto', country: 'Canada' },
  { value: 'America/Bogota', label: 'Bogota (UTC-05:00)', offset: '-05:00', city: 'Bogota', country: 'Colombia' },
  { value: 'America/Lima', label: 'Lima (UTC-05:00)', offset: '-05:00', city: 'Lima', country: 'Peru' },
  { value: 'America/Caracas', label: 'Caracas (UTC-04:00)', offset: '-04:00', city: 'Caracas', country: 'Venezuela' },
  { value: 'America/Halifax', label: 'Halifax (UTC-04:00)', offset: '-04:00', city: 'Halifax', country: 'Canada' },
  { value: 'America/Santiago', label: 'Santiago (UTC-04:00)', offset: '-04:00', city: 'Santiago', country: 'Chile' },
  { value: 'America/St_Johns', label: 'St. Johns (UTC-03:30)', offset: '-03:30', city: 'St. Johns', country: 'Canada' },
  { value: 'America/Sao_Paulo', label: 'São Paulo (UTC-03:00)', offset: '-03:00', city: 'São Paulo', country: 'Brazil' },
  { value: 'America/Argentina/Buenos_Aires', label: 'Buenos Aires (UTC-03:00)', offset: '-03:00', city: 'Buenos Aires', country: 'Argentina' },
  { value: 'America/Godthab', label: 'Nuuk (UTC-03:00)', offset: '-03:00', city: 'Nuuk', country: 'Greenland' },
  { value: 'Atlantic/South_Georgia', label: 'South Georgia (UTC-02:00)', offset: '-02:00', city: 'South Georgia', country: 'UK Territory' },
  { value: 'Atlantic/Azores', label: 'Azores (UTC-01:00)', offset: '-01:00', city: 'Azores', country: 'Portugal' },
  { value: 'Atlantic/Cape_Verde', label: 'Cape Verde (UTC-01:00)', offset: '-01:00', city: 'Cape Verde', country: 'Cape Verde' },
  { value: 'Europe/London', label: 'London (UTC+00:00)', offset: '+00:00', city: 'London', country: 'UK' },
  { value: 'Europe/Dublin', label: 'Dublin (UTC+00:00)', offset: '+00:00', city: 'Dublin', country: 'Ireland' },
  { value: 'Europe/Lisbon', label: 'Lisbon (UTC+00:00)', offset: '+00:00', city: 'Lisbon', country: 'Portugal' },
  { value: 'Africa/Casablanca', label: 'Casablanca (UTC+01:00)', offset: '+01:00', city: 'Casablanca', country: 'Morocco' },
  { value: 'Europe/Paris', label: 'Paris (UTC+01:00)', offset: '+01:00', city: 'Paris', country: 'France' },
  { value: 'Europe/Berlin', label: 'Berlin (UTC+01:00)', offset: '+01:00', city: 'Berlin', country: 'Germany' },
  { value: 'Europe/Rome', label: 'Rome (UTC+01:00)', offset: '+01:00', city: 'Rome', country: 'Italy' },
  { value: 'Europe/Madrid', label: 'Madrid (UTC+01:00)', offset: '+01:00', city: 'Madrid', country: 'Spain' },
  { value: 'Europe/Amsterdam', label: 'Amsterdam (UTC+01:00)', offset: '+01:00', city: 'Amsterdam', country: 'Netherlands' },
  { value: 'Europe/Brussels', label: 'Brussels (UTC+01:00)', offset: '+01:00', city: 'Brussels', country: 'Belgium' },
  { value: 'Europe/Stockholm', label: 'Stockholm (UTC+01:00)', offset: '+01:00', city: 'Stockholm', country: 'Sweden' },
  { value: 'Africa/Lagos', label: 'Lagos (UTC+01:00)', offset: '+01:00', city: 'Lagos', country: 'Nigeria' },
  { value: 'Europe/Athens', label: 'Athens (UTC+02:00)', offset: '+02:00', city: 'Athens', country: 'Greece' },
  { value: 'Europe/Helsinki', label: 'Helsinki (UTC+02:00)', offset: '+02:00', city: 'Helsinki', country: 'Finland' },
  { value: 'Europe/Istanbul', label: 'Istanbul (UTC+03:00)', offset: '+03:00', city: 'Istanbul', country: 'Turkey' },
  { value: 'Europe/Kiev', label: 'Kyiv (UTC+02:00)', offset: '+02:00', city: 'Kyiv', country: 'Ukraine' },
  { value: 'Africa/Cairo', label: 'Cairo (UTC+02:00)', offset: '+02:00', city: 'Cairo', country: 'Egypt' },
  { value: 'Africa/Johannesburg', label: 'Johannesburg (UTC+02:00)', offset: '+02:00', city: 'Johannesburg', country: 'South Africa' },
  { value: 'Europe/Moscow', label: 'Moscow (UTC+03:00)', offset: '+03:00', city: 'Moscow', country: 'Russia' },
  { value: 'Asia/Riyadh', label: 'Riyadh (UTC+03:00)', offset: '+03:00', city: 'Riyadh', country: 'Saudi Arabia' },
  { value: 'Asia/Baghdad', label: 'Baghdad (UTC+03:00)', offset: '+03:00', city: 'Baghdad', country: 'Iraq' },
  { value: 'Africa/Nairobi', label: 'Nairobi (UTC+03:00)', offset: '+03:00', city: 'Nairobi', country: 'Kenya' },
  { value: 'Asia/Tehran', label: 'Tehran (UTC+03:30)', offset: '+03:30', city: 'Tehran', country: 'Iran' },
  { value: 'Asia/Dubai', label: 'Dubai (UTC+04:00)', offset: '+04:00', city: 'Dubai', country: 'UAE' },
  { value: 'Asia/Baku', label: 'Baku (UTC+04:00)', offset: '+04:00', city: 'Baku', country: 'Azerbaijan' },
  { value: 'Asia/Kabul', label: 'Kabul (UTC+04:30)', offset: '+04:30', city: 'Kabul', country: 'Afghanistan' },
  { value: 'Asia/Karachi', label: 'Karachi (UTC+05:00)', offset: '+05:00', city: 'Karachi', country: 'Pakistan' },
  { value: 'Asia/Tashkent', label: 'Tashkent (UTC+05:00)', offset: '+05:00', city: 'Tashkent', country: 'Uzbekistan' },
  { value: 'Asia/Kolkata', label: 'Mumbai (UTC+05:30)', offset: '+05:30', city: 'Mumbai', country: 'India' },
  { value: 'Asia/Colombo', label: 'Colombo (UTC+05:30)', offset: '+05:30', city: 'Colombo', country: 'Sri Lanka' },
  { value: 'Asia/Kathmandu', label: 'Kathmandu (UTC+05:45)', offset: '+05:45', city: 'Kathmandu', country: 'Nepal' },
  { value: 'Asia/Dhaka', label: 'Dhaka (UTC+06:00)', offset: '+06:00', city: 'Dhaka', country: 'Bangladesh' },
  { value: 'Asia/Almaty', label: 'Almaty (UTC+06:00)', offset: '+06:00', city: 'Almaty', country: 'Kazakhstan' },
  { value: 'Asia/Yangon', label: 'Yangon (UTC+06:30)', offset: '+06:30', city: 'Yangon', country: 'Myanmar' },
  { value: 'Asia/Bangkok', label: 'Bangkok (UTC+07:00)', offset: '+07:00', city: 'Bangkok', country: 'Thailand' },
  { value: 'Asia/Jakarta', label: 'Jakarta (UTC+07:00)', offset: '+07:00', city: 'Jakarta', country: 'Indonesia' },
  { value: 'Asia/Ho_Chi_Minh', label: 'Ho Chi Minh (UTC+07:00)', offset: '+07:00', city: 'Ho Chi Minh', country: 'Vietnam' },
  { value: 'Asia/Shanghai', label: 'Shanghai (UTC+08:00)', offset: '+08:00', city: 'Shanghai', country: 'China' },
  { value: 'Asia/Hong_Kong', label: 'Hong Kong (UTC+08:00)', offset: '+08:00', city: 'Hong Kong', country: 'Hong Kong' },
  { value: 'Asia/Singapore', label: 'Singapore (UTC+08:00)', offset: '+08:00', city: 'Singapore', country: 'Singapore' },
  { value: 'Asia/Taipei', label: 'Taipei (UTC+08:00)', offset: '+08:00', city: 'Taipei', country: 'Taiwan' },
  { value: 'Australia/Perth', label: 'Perth (UTC+08:00)', offset: '+08:00', city: 'Perth', country: 'Australia' },
  { value: 'Asia/Seoul', label: 'Seoul (UTC+09:00)', offset: '+09:00', city: 'Seoul', country: 'South Korea' },
  { value: 'Asia/Tokyo', label: 'Tokyo (UTC+09:00)', offset: '+09:00', city: 'Tokyo', country: 'Japan' },
  { value: 'Australia/Darwin', label: 'Darwin (UTC+09:30)', offset: '+09:30', city: 'Darwin', country: 'Australia' },
  { value: 'Australia/Adelaide', label: 'Adelaide (UTC+09:30)', offset: '+09:30', city: 'Adelaide', country: 'Australia' },
  { value: 'Australia/Sydney', label: 'Sydney (UTC+10:00)', offset: '+10:00', city: 'Sydney', country: 'Australia' },
  { value: 'Australia/Brisbane', label: 'Brisbane (UTC+10:00)', offset: '+10:00', city: 'Brisbane', country: 'Australia' },
  { value: 'Pacific/Guam', label: 'Guam (UTC+10:00)', offset: '+10:00', city: 'Guam', country: 'USA' },
  { value: 'Pacific/Noumea', label: 'Noumea (UTC+11:00)', offset: '+11:00', city: 'Noumea', country: 'New Caledonia' },
  { value: 'Pacific/Auckland', label: 'Auckland (UTC+12:00)', offset: '+12:00', city: 'Auckland', country: 'New Zealand' },
  { value: 'Pacific/Fiji', label: 'Fiji (UTC+12:00)', offset: '+12:00', city: 'Fiji', country: 'Fiji' },
  { value: 'Pacific/Tongatapu', label: 'Nuku\'alofa (UTC+13:00)', offset: '+13:00', city: 'Nuku\'alofa', country: 'Tonga' },
];

export const defaultTimeZones = [
  'America/New_York',
  'Europe/London',
  'Asia/Tokyo',
];

export function getTimeInZone(timeZone: string, date: Date = new Date()): string {
  return date.toLocaleTimeString('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

export function getDateInZone(timeZone: string, date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function getActualOffset(timeZone: string, date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'shortOffset',
  });
  
  const parts = formatter.formatToParts(date);
  const offsetPart = parts.find(part => part.type === 'timeZoneName');
  
  if (offsetPart && offsetPart.value !== timeZone) {
    return offsetPart.value.replace('GMT', 'UTC');
  }
  
  const info = timeZones.find(tz => tz.value === timeZone);
  return info ? `UTC${info.offset}` : 'UTC+00:00';
}

export function getTimeZoneInfo(value: string): TimeZoneInfo | undefined {
  return timeZones.find(tz => tz.value === value);
}

export function isDateDifferent(timeZone: string, referenceDate: Date = new Date()): {
  different: boolean;
  difference: 'tomorrow' | 'yesterday' | null;
} {
  const localDate = new Date(referenceDate).toLocaleDateString('en-US');
  const zoneDate = new Date(referenceDate).toLocaleDateString('en-US', { timeZone });
  
  if (localDate === zoneDate) {
    return { different: false, difference: null };
  }
  
  const localTime = new Date(referenceDate).getTime();
  const zoneDateObj = new Date(zoneDate);
  const localDateObj = new Date(localDate);
  
  return {
    different: true,
    difference: zoneDateObj > localDateObj ? 'tomorrow' : 'yesterday',
  };
}
