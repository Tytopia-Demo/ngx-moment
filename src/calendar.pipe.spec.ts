import 'reflect-metadata';
import { NgZone } from '@angular/core';
import { startOfDay, addDays } from 'date-fns';
import { CalendarPipe } from './calendar.pipe';

class NgZoneMock {
  runOutsideAngular(fn: Function) {
    return fn();
  }
  run(fn: Function) {
    return fn();
  }
}

describe('CalendarPipe', () => {
  describe('#transform', () => {
    const pipe = new CalendarPipe(null, new NgZoneMock() as NgZone);
    it('should transform the start of the current day to contain "today"', () => {
      const result = pipe.transform(startOfDay(new Date()));
      expect(result.toLowerCase()).toContain('today');
    });

    it('should transform the start of the current day to contain "yesterday"', () => {
      const testDate = startOfDay(new Date());
      const referenceTime = addDays(new Date(), 1);
      const result = pipe.transform(testDate, referenceTime);
      expect(result.toLowerCase()).toContain('yesterday');
    });

    it('should transform date with custom format', () => {
      const testDate = new Date(2016, 0, 13, 1, 23, 45);
      const formats = { sameElse: 'MMMM Do YYYY, h:mm:ss A' };
      const result = pipe.transform(testDate, formats);
      expect(result).toBeTruthy();
    });

    it('should support any order of arguments', () => {
      const testDate = new Date();
      const referenceTime = addDays(new Date(), 1);
      const formats = { lastDay: '[Last day at] h:mm A' };
      expect(pipe.transform(testDate, formats, referenceTime)).toBe(
        pipe.transform(testDate, referenceTime, formats),
      );
    });
  });
});
