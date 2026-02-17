/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import { Pipe, PipeTransform } from '@angular/core';
import { format, parseISO, isValid, parse } from 'date-fns';

@Pipe({ name: 'amDateFormat' })
export class DateFormatPipe implements PipeTransform {
  transform(value: Date | string | number, ...args: any[]): string {
    if (!value) {
      return '';
    }

    const formatString = args[0];
    if (!formatString) {
      return '';
    }

    let date: Date;
    if (value instanceof Date) {
      date = value;
    } else if (typeof value === 'string') {
      // Try to parse ISO format first
      date = parseISO(value);
      if (!isValid(date)) {
        // Fall back to native Date constructor
        date = new Date(value);
      }
    } else if (typeof value === 'number') {
      date = new Date(value);
    } else {
      return '';
    }

    if (!isValid(date)) {
      return '';
    }

    // Convert moment.js format tokens to date-fns format tokens
    const dateFnsFormat = this.convertMomentFormatToDateFns(formatString);
    return format(date, dateFnsFormat);
  }

  private convertMomentFormatToDateFns(momentFormat: string): string {
    // Map common moment.js format tokens to date-fns equivalents
    let result = momentFormat;

    // Year
    result = result.replace(/YYYY/g, 'yyyy');
    result = result.replace(/YY/g, 'yy');

    // Month
    result = result.replace(/MMMM/g, 'MMMM');
    result = result.replace(/MMM/g, 'MMM');
    result = result.replace(/MM/g, 'MM');
    result = result.replace(/M(?!M)/g, 'M');

    // Day of month
    result = result.replace(/DD/g, 'dd');
    result = result.replace(/D(?!D)/g, 'd');

    // Day of year
    result = result.replace(/DDDD/g, 'DDD');
    result = result.replace(/DDD/g, 'D');

    // Hour
    result = result.replace(/HH/g, 'HH');
    result = result.replace(/H(?!H)/g, 'H');
    result = result.replace(/hh/g, 'hh');
    result = result.replace(/h(?!h)/g, 'h');

    // Minute
    result = result.replace(/mm/g, 'mm');
    result = result.replace(/m(?!m)/g, 'm');

    // Second
    result = result.replace(/ss/g, 'ss');
    result = result.replace(/s(?!s)/g, 's');

    // AM/PM
    result = result.replace(/A/g, 'a');
    result = result.replace(/a/g, 'a');

    // Day of week
    result = result.replace(/dddd/g, 'EEEE');
    result = result.replace(/ddd/g, 'EEE');
    result = result.replace(/dd/g, 'EE');
    result = result.replace(/d/g, 'E');

    // Ordinal
    result = result.replace(/Do/g, 'do');

    // Localized formats (LL, LLL, etc.)
    // These are approximate conversions
    result = result.replace(/LLLL/g, 'EEEE, MMMM d, yyyy h:mm a');
    result = result.replace(/LLL/g, 'MMMM d, yyyy h:mm a');
    result = result.replace(/LL/g, 'MMMM d, yyyy');
    result = result.replace(/L/g, 'MM/dd/yyyy');

    return result;
  }
}
