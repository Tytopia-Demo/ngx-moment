/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import {
  Pipe,
  ChangeDetectorRef,
  PipeTransform,
  EventEmitter,
  OnDestroy,
  NgZone,
} from '@angular/core';
import {
  formatRelative,
  isToday,
  isYesterday,
  isTomorrow,
  parseISO,
  isValid,
  startOfDay,
  addDays,
  differenceInMilliseconds
} from 'date-fns';
import { Subscription } from 'rxjs';

@Pipe({ name: 'amCalendar', pure: false })
export class CalendarPipe implements PipeTransform, OnDestroy {
  /**
   * Internal reference counter, so we can clean up when no instances are in use
   */
  private static refs = 0;

  private static timer: number | null = null;
  private static midnight: EventEmitter<Date> | null = null;

  private midnightSub: Subscription;

  constructor(private cdRef: ChangeDetectorRef, private ngZone: NgZone) {
    // using a single static timer for all instances of this pipe for performance reasons
    CalendarPipe.initTimer(ngZone);

    CalendarPipe.refs++;

    // values such as Today will need to be replaced with Yesterday after midnight,
    // so make sure we subscribe to an EventEmitter that we set up to emit at midnight
    this.midnightSub = CalendarPipe.midnight.subscribe(() => {
      this.ngZone.run(() => this.cdRef.markForCheck());
    });
  }

  transform(value: Date | string | number, ...args: any[]): any {
    let formats: any = null;
    let referenceTime: Date = new Date();

    for (let i = 0, len = args.length; i < len; i++) {
      if (args[i] !== null) {
        if (typeof args[i] === 'object' && !(args[i] instanceof Date)) {
          formats = args[i];
        } else {
          referenceTime = this.parseDate(args[i]);
        }
      }
    }

    const date = this.parseDate(value);

    // Use formatRelative for calendar-like formatting
    if (formats) {
      // If custom formats are provided, use them
      // This is a simplified implementation
      return this.formatWithCustomFormats(date, referenceTime, formats);
    }

    return formatRelative(date, referenceTime);
  }

  ngOnDestroy(): void {
    if (CalendarPipe.refs > 0) {
      CalendarPipe.refs--;
    }

    if (CalendarPipe.refs === 0) {
      CalendarPipe.removeTimer();
    }

    this.midnightSub.unsubscribe();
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

  private formatWithCustomFormats(date: Date, referenceTime: Date, formats: any): string {
    // Basic custom format support
    // This is a simplified version of moment's calendar formats
    if (isToday(date)) {
      return formats.sameDay || formatRelative(date, referenceTime);
    } else if (isTomorrow(date)) {
      return formats.nextDay || formatRelative(date, referenceTime);
    } else if (isYesterday(date)) {
      return formats.lastDay || formatRelative(date, referenceTime);
    } else {
      return formats.sameElse || formatRelative(date, referenceTime);
    }
  }

  private static initTimer(ngZone: NgZone) {
    // initialize the timer
    if (!CalendarPipe.midnight) {
      CalendarPipe.midnight = new EventEmitter<Date>();
      if (typeof window !== 'undefined') {
        const timeToUpdate = CalendarPipe._getMillisecondsUntilUpdate();
        CalendarPipe.timer = ngZone.runOutsideAngular(() => {
          return window.setTimeout(() => {
            // emit the current date
            CalendarPipe.midnight.emit(new Date());

            // refresh the timer
            CalendarPipe.removeTimer();
            CalendarPipe.initTimer(ngZone);
          }, timeToUpdate);
        });
      }
    }
  }

  private static removeTimer() {
    if (CalendarPipe.timer) {
      window.clearTimeout(CalendarPipe.timer);
      CalendarPipe.timer = null;
      CalendarPipe.midnight = null;
    }
  }

  private static _getMillisecondsUntilUpdate() {
    const now = new Date();
    const tomorrow = addDays(startOfDay(now), 1);
    const timeToMidnight = differenceInMilliseconds(tomorrow, now);
    return timeToMidnight + 1000; // 1 second after midnight
  }
}
