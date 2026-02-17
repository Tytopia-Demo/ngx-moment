import { Pipe, PipeTransform } from '@angular/core';
import { parse, parseISO, isValid } from 'date-fns';

@Pipe({ name: 'amParse' })
export class ParsePipe implements PipeTransform {
  transform(value: string | Date | number, formats: string | string[]): Date {
    if (value instanceof Date) {
      return value;
    }

    if (typeof value === 'number') {
      return new Date(value);
    }

    const formatArray = Array.isArray(formats) ? formats : [formats];

    // Try each format until one works
    for (const fmt of formatArray) {
      try {
        // Convert moment format to date-fns format
        const dateFnsFormat = this.convertMomentFormatToDateFns(fmt);
        const parsedDate = parse(value, dateFnsFormat, new Date());
        if (isValid(parsedDate)) {
          return parsedDate;
        }
      } catch (e) {
        // Continue to next format
      }
    }

    // Fall back to ISO parsing
    const isoDate = parseISO(value);
    if (isValid(isoDate)) {
      return isoDate;
    }

    // Last resort: native Date constructor
    return new Date(value);
  }

  private convertMomentFormatToDateFns(momentFormat: string): string {
    let result = momentFormat;

    // Year
    result = result.replace(/YYYY/g, 'yyyy');
    result = result.replace(/YY/g, 'yy');

    // Month
    result = result.replace(/MM/g, 'MM');
    result = result.replace(/M(?!M)/g, 'M');

    // Day of month
    result = result.replace(/DD/g, 'dd');
    result = result.replace(/D(?!D)/g, 'd');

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

    return result;
  }
}
