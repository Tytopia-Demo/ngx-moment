/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import { Pipe, PipeTransform } from '@angular/core';
import { parse, parseISO, isValid } from 'date-fns';
import { utcToZonedTime } from 'date-fns-tz';

@Pipe({ name: 'amFromUtc' })
export class FromUtcPipe implements PipeTransform {
  transform(value: Date | string | number, formats?: string | string[], ...args: string[]): Date {
    let date: Date;

    if (value instanceof Date) {
      date = value;
    } else if (typeof value === 'string') {
      if (formats) {
        // If formats are provided, try to parse with them
        const formatArray = Array.isArray(formats) ? formats : [formats];
        date = null;
        for (const fmt of formatArray) {
          try {
            const parsedDate = parse(value, fmt, new Date());
            if (isValid(parsedDate)) {
              date = parsedDate;
              break;
            }
          } catch (e) {
            // Continue to next format
          }
        }
        if (!date) {
          date = parseISO(value);
        }
      } else {
        date = parseISO(value);
        if (!isValid(date)) {
          date = new Date(value);
        }
      }
    } else if (typeof value === 'number') {
      date = new Date(value);
    } else {
      date = new Date();
    }

    // Convert from UTC to local timezone
    return utcToZonedTime(date, 'UTC');
  }
}
