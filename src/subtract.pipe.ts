/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import { Pipe, PipeTransform } from '@angular/core';
import {
  sub,
  subYears,
  subMonths,
  subWeeks,
  subDays,
  subHours,
  subMinutes,
  subSeconds,
  parseISO,
  isValid
} from 'date-fns';

@Pipe({ name: 'amSubtract' })
export class SubtractPipe implements PipeTransform {
  transform(
    value: Date | string | number,
    amount: number | Duration,
    unit?: string,
  ): Date {
    if (
      typeof amount === 'undefined' ||
      (typeof amount === 'number' && typeof unit === 'undefined')
    ) {
      throw new Error('SubtractPipe: missing required arguments');
    }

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

    if (typeof amount === 'number' && unit) {
      switch (unit) {
        case 'years':
        case 'year':
        case 'y':
          return subYears(date, amount);
        case 'months':
        case 'month':
        case 'M':
          return subMonths(date, amount);
        case 'weeks':
        case 'week':
        case 'w':
          return subWeeks(date, amount);
        case 'days':
        case 'day':
        case 'd':
          return subDays(date, amount);
        case 'hours':
        case 'hour':
        case 'h':
          return subHours(date, amount);
        case 'minutes':
        case 'minute':
        case 'm':
          return subMinutes(date, amount);
        case 'seconds':
        case 'second':
        case 's':
          return subSeconds(date, amount);
        default:
          return date;
      }
    }

    // If amount is a Duration object
    if (typeof amount === 'object') {
      return sub(date, amount as Duration);
    }

    return date;
  }
}
