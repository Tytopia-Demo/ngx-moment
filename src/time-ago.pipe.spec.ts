import { NgZone } from '@angular/core';
import { TimeAgoPipe } from './time-ago.pipe';
import { differenceInMilliseconds, addMinutes, addHours } from 'date-fns';

declare var global: any;

jest.useFakeTimers();

class NgZoneMock {
  runOutsideAngular(fn: Function) {
    return fn();
  }
  run(fn: Function) {
    return fn();
  }
}

const _Date = Date;

function fakeDate(defaultDate: string | number) {
  global.Date = function (arg: any) {
    return new _Date(typeof arg !== 'undefined' ? arg : defaultDate);
  };
  global.Date.UTC = _Date.UTC;
}

describe('TimeAgoPipe', () => {
  describe('#transform', () => {
    afterEach(() => {
      global.Date = _Date;
      jest.clearAllTimers();
    });

    it('should transform the current date to "less than a minute ago"', () => {
      const pipe = new TimeAgoPipe(null, new NgZoneMock() as NgZone);
      const result = pipe.transform(new Date());
      expect(result).toMatch(/less than a minute|a few seconds/);
    });

    it('should support string dates', () => {
      const pipe = new TimeAgoPipe(null, new NgZoneMock() as NgZone);
      const dateStr = new Date().toISOString();
      const result = pipe.transform(dateStr);
      expect(result).toMatch(/less than a minute|a few seconds/);
    });

    it('should omit the suffix if second parameter is truthy', () => {
      const pipe = new TimeAgoPipe(null, new NgZoneMock() as NgZone);
      const result = pipe.transform(new Date(new Date().getTime() + 60000), true);
      expect(result).toMatch(/minute|1 minute/);
      expect(result).not.toContain('ago');
    });

    it('should automatically update the text as time passes', () => {
      const changeDetectorMock = { markForCheck: jest.fn() };
      const pipe = new TimeAgoPipe(changeDetectorMock as any, new NgZoneMock() as NgZone);
      const result = pipe.transform(new Date());
      expect(result).toMatch(/less than a minute|a few seconds/);
      expect(changeDetectorMock.markForCheck).not.toHaveBeenCalled();
      jest.advanceTimersByTime(60000);
      expect(changeDetectorMock.markForCheck).toHaveBeenCalled();
    });

    it('should update the text with a new date instance different from the previous one', () => {
      const changeDetectorMock = { markForCheck: jest.fn() };
      const pipe = new TimeAgoPipe(changeDetectorMock as any, new NgZoneMock() as NgZone);
      fakeDate('2016-05-01');
      const result1 = pipe.transform(new Date());
      expect(result1).toMatch(/less than a minute|a few seconds/);
      const result2 = pipe.transform(new Date(0));
      expect(result2).toContain('years ago');
      const result3 = pipe.transform(new Date());
      expect(result3).toMatch(/less than a minute|a few seconds/);
      const result4 = pipe.transform(new Date(0));
      expect(result4).toContain('years ago');
    });

    it('should update the text when the date instance time is updated', () => {
      const changeDetectorMock = { markForCheck: jest.fn() };
      const pipe = new TimeAgoPipe(changeDetectorMock as any, new NgZoneMock() as NgZone);
      fakeDate('2016-05-01');
      const date = new Date();
      const result1 = pipe.transform(date);
      expect(result1).toMatch(/less than a minute|a few seconds/);
      date.setFullYear(2000);
      const result2 = pipe.transform(date);
      expect(result2).toContain('years ago');

      const date2 = new Date();
      const result3 = pipe.transform(date2);
      expect(result3).toMatch(/less than a minute|a few seconds/);
      date2.setFullYear(2000);
      const result4 = pipe.transform(date2);
      expect(result4).toContain('years ago');
    });

    it('should remove all timers when destroyed', () => {
      const changeDetectorMock = { markForCheck: jest.fn() };
      const pipe = new TimeAgoPipe(changeDetectorMock as any, new NgZoneMock() as NgZone);
      const result = pipe.transform(new Date());
      expect(result).toMatch(/less than a minute|a few seconds/);
      pipe.ngOnDestroy();
      jest.advanceTimersByTime(60000);
      expect(changeDetectorMock.markForCheck).not.toHaveBeenCalled();
    });

    it('should transform a date to a different format when a format function is provided', () => {
      const changeDetectorMock = { markForCheck: jest.fn() };
      const formatFnMock = (d: Date) => {
        const seconds = differenceInMilliseconds(d, new Date()) / 1000;
        return seconds >= 3600 ? '' : `${Math.floor(seconds / 60)} min ago`;
      };
      const pipe = new TimeAgoPipe(changeDetectorMock as any, new NgZoneMock() as NgZone);
      fakeDate('2016-05-01');
      expect(pipe.transform(addMinutes(new Date(), 20), false, formatFnMock)).toBe('20 min ago');
      expect(pipe.transform(addHours(new Date(), 1), false, formatFnMock)).toBe('');
      expect(pipe.transform(addHours(new Date(), 3), false, formatFnMock)).toBe('');
    });
  });
});
