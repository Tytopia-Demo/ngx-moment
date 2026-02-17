/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import { Pipe, PipeTransform } from '@angular/core';
import { fromUnixTime } from 'date-fns';

@Pipe({ name: 'amFromUnix' })
export class FromUnixPipe implements PipeTransform {
  transform(value: number | string, ...args: string[]): Date {
    const timestamp = typeof value === 'string' ? parseInt(value, 10) : value;
    return fromUnixTime(timestamp);
  }
}
