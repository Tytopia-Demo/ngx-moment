import { Pipe, PipeTransform } from '@angular/core';
import { parseISO, isValid } from 'date-fns';

@Pipe({ name: 'amLocal' })
export class LocalTimePipe implements PipeTransform {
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

    // Return the date as-is since JavaScript Date objects are always in local time
    return date;
  }
}
