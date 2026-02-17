import { Pipe, PipeTransform } from '@angular/core';
import { parseISO, isValid } from 'date-fns';
import { toDate } from 'date-fns-tz';

@Pipe({ name: 'amParseZone' })
export class ParseZonePipe implements PipeTransform {
  transform(value: Date | string | number): Date {
    if (value instanceof Date) {
      return value;
    }

    if (typeof value === 'number') {
      return new Date(value);
    }

    // Try to parse as ISO string with timezone info
    try {
      const date = toDate(value, { timeZone: 'UTC' });
      if (isValid(date)) {
        return date;
      }
    } catch (e) {
      // Continue to fallback
    }

    // Fallback to regular parsing
    const isoDate = parseISO(value);
    if (isValid(isoDate)) {
      return isoDate;
    }

    return new Date(value);
  }
}
