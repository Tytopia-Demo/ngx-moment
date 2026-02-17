import { Pipe, PipeTransform } from '@angular/core';
import { isBefore, parseISO, isValid, startOfDay, startOfMonth, startOfYear, startOfHour, startOfMinute, startOfSecond } from 'date-fns';

@Pipe({
  name: 'amIsBefore',
})
export class IsBeforePipe implements PipeTransform {
  transform(
    value: Date | string | number,
    otherValue: Date | string | number,
    unit?: string,
  ): boolean {
    const date1 = this.parseDate(value);
    const date2 = this.parseDate(otherValue);

    if (!isValid(date1) || !isValid(date2)) {
      return false;
    }

    if (unit) {
      const truncatedDate1 = this.truncateToUnit(date1, unit);
      const truncatedDate2 = this.truncateToUnit(date2, unit);
      return isBefore(truncatedDate1, truncatedDate2);
    }

    return isBefore(date1, date2);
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

  private truncateToUnit(date: Date, unit: string): Date {
    switch (unit) {
      case 'year':
      case 'years':
        return startOfYear(date);
      case 'month':
      case 'months':
        return startOfMonth(date);
      case 'day':
      case 'days':
      case 'date':
        return startOfDay(date);
      case 'hour':
      case 'hours':
        return startOfHour(date);
      case 'minute':
      case 'minutes':
        return startOfMinute(date);
      case 'second':
      case 'seconds':
        return startOfSecond(date);
      default:
        return date;
    }
  }
}
