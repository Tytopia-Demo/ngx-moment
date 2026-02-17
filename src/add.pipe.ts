/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import { Pipe, PipeTransform } from '@angular/core';
import {
  add,
  addYears,
  addMonths,
  addWeeks,
  addDays,
  addHours,
  addMinutes,
  addSeconds,
  parseISO,
  isValid
} from 'date-fns';

@Pipe({ name: 'amAdd' })
export class AddPipe implements PipeTransform {
  transform(
    value: Date | string | number,
    amount: number | Duration,
    unit?: string,
  ): Date {
    if (
      typeof amount === 'undefined' ||
      (typeof amount === 'number' && typeof unit === 'undefined')
    ) {
      throw new Error('AddPipe: missing required arguments');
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
          return addYears(date, amount);
        case 'months':
        case 'month':
        case 'M':
          return addMonths(date, amount);
        case 'weeks':
        case 'week':
        case 'w':
          return addWeeks(date, amount);
        case 'days':
        case 'day':
        case 'd':
          return addDays(date, amount);
        case 'hours':
        case 'hour':
        case 'h':
          return addHours(date, amount);
        case 'minutes':
        case 'minute':
        case 'm':
          return addMinutes(date, amount);
        case 'seconds':
        case 'second':
        case 's':
          return addSeconds(date, amount);
        default:
          return date;
      }
    }

    // If amount is a Duration object
    if (typeof amount === 'object') {
      return add(date, amount as Duration);
    }

    return date;
  }
}
