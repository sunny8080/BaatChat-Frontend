import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  copyToClipboard,
  formatLastMessageAt,
  formatLastSeen,
  formatMsgTime,
  formatTime,
} from './utils';

describe('formatTime', () => {
  it.each([
    [0, '00:00'],
    [9, '00:09'],
    [65, '01:05'],
    [600, '10:00'],
  ])('formats %i seconds as %s', (seconds, expected) => {
    expect(formatTime(seconds)).toBe(expected);
  });
});

describe('formatLastSeen', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 4, 15, 12, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns "Just now" when the user is online', () => {
    expect(formatLastSeen('2025-05-15T10:00:00', true)).toBe('Just now');
  });

  it('formats recent times in minutes and hours', () => {
    expect(formatLastSeen('2025-05-15T11:42:00')).toBe('18m ago');
    expect(formatLastSeen('2025-05-15T09:00:00')).toBe('3h ago');
  });

  it('uses relative labels for yesterday and dates within the last week', () => {
    expect(formatLastSeen('2025-05-14T12:00:00')).toBe('Yesterday');
    expect(formatLastSeen('2025-05-12T12:00:00')).toBe('3d ago');
  });

  it('formats dates from a week ago or earlier as a calendar date', () => {
    expect(formatLastSeen('2025-05-08T12:00:00')).toBe('08 May 2025');
  });
});

describe('formatLastMessageAt', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 4, 15, 12, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns an empty string for missing or invalid dates', () => {
    expect(formatLastMessageAt(undefined)).toBe('');
    expect(formatLastMessageAt('not a date')).toBe('');
  });

  it('formats today as a time and the previous day as yesterday', () => {
    expect(formatLastMessageAt('2025-05-15T09:07:00')).toBe('9:07 AM');
    expect(formatLastMessageAt('2025-05-14T09:07:00')).toBe('yesterday');
  });

  it('formats messages from earlier this week as a weekday', () => {
    expect(formatLastMessageAt('2025-05-12T09:07:00')).toBe('Monday');
  });

  it('formats older messages as DD/MM/YYYY', () => {
    expect(formatLastMessageAt('2025-05-08T09:07:00')).toBe('08/05/2025');
  });
});

describe('formatMsgTime', () => {
  it('formats a valid date as a 12-hour time', () => {
    expect(formatMsgTime('2025-05-15T16:07:00')).toBe('4:07 PM');
  });

  it('returns an empty string for missing or invalid dates', () => {
    expect(formatMsgTime('')).toBe('');
    expect(formatMsgTime('not a date')).toBe('');
  });
});

describe('copyToClipboard', () => {
  const writeText = vi.fn<(...args: [string]) => Promise<void>>();

  beforeEach(() => {
    vi.useFakeTimers();
    writeText.mockReset().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('writes the provided text to the clipboard', async () => {
    await copyToClipboard('hello');

    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it('sets the copied identifier and clears it after two seconds', async () => {
    const setCopiedId = vi.fn();

    await copyToClipboard('hello', 'user-email', setCopiedId);

    expect(setCopiedId).toHaveBeenCalledWith('user-email');
    expect(setCopiedId).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(2000);

    expect(setCopiedId).toHaveBeenLastCalledWith('');
  });

  it('does not update copied state when either optional argument is omitted', async () => {
    const setCopiedId = vi.fn();

    await copyToClipboard('hello', '', setCopiedId);

    expect(setCopiedId).not.toHaveBeenCalled();
  });

  it('handles clipboard write failures without rejecting', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    writeText.mockRejectedValueOnce(new Error('Clipboard unavailable'));

    await expect(copyToClipboard('hello')).resolves.toBeUndefined();

    expect(error).toHaveBeenCalledWith('Failed to copy text !!');
  });
});
