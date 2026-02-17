/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import { Pipe, PipeTransform } from '@angular/core';
import {
  differenceInYears,
  differenceInMonths,
  differenceInWeeks,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
  differenceInMilliseconds,
  parseISO,
  isValid
} from 'date-fns';

@Pipe({ name: 'amDifference' })
export class DifferencePipe implements PipeTransform {
  transform(
    value: Date | string | number,
    otherValue: Date | string | number,
    unit?: string,
    precision?: boolean,
  ): number {
    const date1 = this.parseDate(value);
    const date2 = otherValue !== null ? this.parseDate(otherValue) : new Date();

    if (!isValid(date1) || !isValid(date2)) {
      return 0;
    }

    // If precision is true, return decimal values using milliseconds
    if (precision) {
      const diffMs = differenceInMilliseconds(date1, date2);
      switch (unit) {
        case 'years':
        case 'year':
        case 'y':
          return diffMs / (1000 * 60 * 60 * 24 * 365.25);
        case 'months':
        case 'month':
        case 'M':
          return diffMs / (1000 * 60 * 60 * 24 * 30.44);
        case 'weeks':
        case 'week':
        case 'w':
          return diffMs / (1000 * 60 * 60 * 24 * 7);
        case 'days':
        case 'day':
        case 'd':
          return diffMs / (1000 * 60 * 60 * 24);
        case 'hours':
        case 'hour':
        case 'h':
          return diffMs / (1000 * 60 * 60);
        case 'minutes':
        case 'minute':
        case 'm':
          return diffMs / (1000 * 60);
        case 'seconds':
        case 'second':
        case 's':
          return diffMs / 1000;
        case 'milliseconds':
        case 'millisecond':
        case 'ms':
          return diffMs;
        default:
          return diffMs;
      }
    }

    // Return integer values
    switch (unit) {
      case 'years':
      case 'year':
      case 'y':
        return differenceInYears(date1, date2);
      case 'months':
      case 'month':
      case 'M':
        return differenceInMonths(date1, date2);
      case 'weeks':
      case 'week':
      case 'w':
        return differenceInWeeks(date1, date2);
      case 'days':
      case 'day':
      case 'd':
        return differenceInDays(date1, date2);
      case 'hours':
      case 'hour':
      case 'h':
        return differenceInHours(date1, date2);
      case 'minutes':
      case 'minute':
      case 'm':
        return differenceInMinutes(date1, date2);
      case 'seconds':
      case 'second':
      case 's':
        return differenceInSeconds(date1, date2);
      case 'milliseconds':
      case 'millisecond':
      case 'ms':
        return differenceInMilliseconds(date1, date2);
      default:
        return differenceInMilliseconds(date1, date2);
    }
  }

  private parseDate(value: Date | string | number): Date {
    if (value instanceof Date) {
      return value;
    } else if (typeof value === 'string') {
      const date = parseISO(value);
      return isValid(date) ? date : new Date(value);
    } else if (typeof value === 'number') {
      return new Date(value);
    }
    return new Date();
  }
}
