/* ngx-moment (c) 2015, 2016 Uri Shaked / MIT Licence */

import { Pipe, ChangeDetectorRef, PipeTransform, OnDestroy, NgZone } from '@angular/core';
import { formatDistance, differenceInMinutes, parseISO, isValid } from 'date-fns';

@Pipe({ name: 'amTimeAgo', pure: false })
export class TimeAgoPipe implements PipeTransform, OnDestroy {
  private currentTimer: number | null;

  private lastTime: number;
  private lastValue: Date | string | number;
  private lastOmitSuffix: boolean;
  private lastLocale?: string;
  private lastText: string;
  private formatFn: (d: Date) => string;

  constructor(private cdRef: ChangeDetectorRef, private ngZone: NgZone) {}

  format(d: Date) {
    return formatDistance(d, new Date(), { addSuffix: !this.lastOmitSuffix });
  }

  transform(
    value: Date | string | number,
    omitSuffix?: boolean,
    formatFn?: (d: Date) => string,
  ): string {
    if (this.hasChanged(value, omitSuffix)) {
      this.lastTime = this.getTime(value);
      this.lastValue = value;
      this.lastOmitSuffix = omitSuffix;
      this.lastLocale = this.getLocale(value);
      this.formatFn = formatFn || this.format.bind(this);
      this.removeTimer();
      this.createTimer();
      this.lastText = this.formatFn(this.parseDate(value));
    } else {
      this.createTimer();
    }

    return this.lastText;
  }

  ngOnDestroy(): void {
    this.removeTimer();
  }

  private createTimer() {
    if (this.currentTimer) {
      return;
    }

    const dateInstance = this.parseDate(this.lastValue);
    const timeToUpdate = this.getSecondsUntilUpdate(dateInstance) * 1000;

    this.currentTimer = this.ngZone.runOutsideAngular(() => {
      if (typeof window !== 'undefined') {
        return window.setTimeout(() => {
          this.lastText = this.formatFn(this.parseDate(this.lastValue));

          this.currentTimer = null;
          this.ngZone.run(() => this.cdRef.markForCheck());
        }, timeToUpdate);
      } else {
        return null;
      }
    });
  }

  private removeTimer() {
    if (this.currentTimer) {
      window.clearTimeout(this.currentTimer);
      this.currentTimer = null;
    }
  }

  private getSecondsUntilUpdate(dateInstance: Date) {
    const howOld = Math.abs(differenceInMinutes(new Date(), dateInstance));
    if (howOld < 1) {
      return 1;
    } else if (howOld < 60) {
      return 30;
    } else if (howOld < 180) {
      return 300;
    } else {
      return 3600;
    }
  }

  private hasChanged(value: Date | string | number, omitSuffix?: boolean): boolean {
    return (
      this.getTime(value) !== this.lastTime ||
      this.getLocale(value) !== this.lastLocale ||
      omitSuffix !== this.lastOmitSuffix
    );
  }

  private getTime(value: Date | string | number): number {
    if (value instanceof Date) {
      return value.getTime();
    } else {
      return this.parseDate(value).getTime();
    }
  }

  private getLocale(value: Date | string | number): string | null {
    // date-fns doesn't have built-in locale on date objects
    // Always return a consistent value
    return 'en';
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
