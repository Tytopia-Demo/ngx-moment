import { Pipe, PipeTransform } from '@angular/core';
import { parseISO, isValid } from 'date-fns';

@Pipe({ name: 'amLocale' })
export class LocalePipe implements PipeTransform {
  transform(value: Date | string | number, locale: string): Date {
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

    // Note: date-fns handles locale via the format function, not on the date object itself
    // This pipe now just returns the date and locale handling is done in format pipes
    return date;
  }
}
