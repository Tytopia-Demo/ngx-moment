import { Pipe, PipeTransform } from '@angular/core';
import { parseISO, isValid } from 'date-fns';
import { zonedTimeToUtc } from 'date-fns-tz';

@Pipe({ name: 'amUtc' })
export class UtcPipe implements PipeTransform {
  transform(value: Date | string | number): Date {
    let date: Date;
    if (value instanceof Date) {
      date = value;
    } else if (typeof value === 'string') {
      date = parseISO(value);
      if (!isValid(date)) {
        date = new Date(value);
      }
    } else if (typeof value === 'number') {
      date = new Date(value);
    } else {
      date = new Date();
    }

    // Convert to UTC
    return zonedTimeToUtc(date, 'UTC');
  }
}
