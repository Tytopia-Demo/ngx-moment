import { Inject, Optional, Pipe, PipeTransform } from '@angular/core';
import { formatDuration, intervalToDuration } from 'date-fns';
import { NGX_MOMENT_OPTIONS, NgxMomentOptions } from './moment-options';

@Pipe({ name: 'amDuration' })
export class DurationPipe implements PipeTransform {
  allowedUnits: Array<string> = ['ss', 's', 'm', 'h', 'd', 'M'];

  constructor(@Optional() @Inject(NGX_MOMENT_OPTIONS) momentOptions?: NgxMomentOptions) {
    this._applyOptions(momentOptions);
  }

  transform(value: number, ...args: string[]): string {
    if (typeof args === 'undefined' || args.length !== 1) {
      throw new Error('DurationPipe: missing required time unit argument');
    }

    const unit = args[0];
    let milliseconds = 0;

    // Convert the value to milliseconds based on the unit
    switch (unit) {
      case 'seconds':
      case 'second':
      case 's':
        milliseconds = value * 1000;
        break;
      case 'minutes':
      case 'minute':
      case 'm':
        milliseconds = value * 60 * 1000;
        break;
      case 'hours':
      case 'hour':
      case 'h':
        milliseconds = value * 60 * 60 * 1000;
        break;
      case 'days':
      case 'day':
      case 'd':
        milliseconds = value * 24 * 60 * 60 * 1000;
        break;
      case 'weeks':
      case 'week':
      case 'w':
        milliseconds = value * 7 * 24 * 60 * 60 * 1000;
        break;
      case 'months':
      case 'month':
      case 'M':
        milliseconds = value * 30 * 24 * 60 * 60 * 1000;
        break;
      case 'years':
      case 'year':
      case 'y':
        milliseconds = value * 365 * 24 * 60 * 60 * 1000;
        break;
      default:
        milliseconds = value;
    }

    // Create a duration from start to end
    const start = new Date(0);
    const end = new Date(milliseconds);
    const duration = intervalToDuration({ start, end });

    // Format the duration in a human-readable way
    return formatDuration(duration, { format: this.getNonZeroUnits(duration) });
  }

  private getNonZeroUnits(duration: Duration): string[] {
    const units: string[] = [];
    if (duration.years) units.push('years');
    if (duration.months) units.push('months');
    if (duration.weeks) units.push('weeks');
    if (duration.days) units.push('days');
    if (duration.hours) units.push('hours');
    if (duration.minutes) units.push('minutes');
    if (duration.seconds) units.push('seconds');

    // Return the most significant units (up to 2)
    return units.length > 0 ? units.slice(0, 2) : ['seconds'];
  }

  private _applyOptions(momentOptions: NgxMomentOptions): void {
    if (!momentOptions) {
      return;
    }

    // date-fns doesn't have configurable relative time thresholds like moment
    // This is kept for API compatibility but doesn't do anything
    if (!!momentOptions.relativeTimeThresholdOptions) {
      // No-op for date-fns compatibility
    }
  }
}
