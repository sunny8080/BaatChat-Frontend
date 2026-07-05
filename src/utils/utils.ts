import morseCodes from '../data/morseCodes.json';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import type { Dispatch, SetStateAction } from 'react';
import type UserInterface from '../interfaces/UserInterface';
import { DELETE_FOR_EVERYONE_WINDOW, type CookiesSetting, type SetCookieOptions } from './constant';
dayjs.extend(relativeTime);

/**
 * Indicates whether the app is running in the development environment.
 */
export const isDev = import.meta.env.VITE_NODE_ENV === 'development';

/**
 *
 * @param t time in seconds
 * @returns returns time in MM:SS format
 */
export const formatTime = (t: number) => {
  const min = String(Math.floor(t / 60)).padStart(2, '0');
  const sec = String(t % 60).padStart(2, '0');
  return `${min}:${sec}`;
};

/**
 * Represents a single morse-code item.
 */
export type MorseItem = {
  id: number;
  morse: string;
  hint: string;
  decoded: string;
  category: string;
};

/**
 * Selects a random morse-code challenge from the bundled dataset.
 *
 * @returns A randomly selected morse-code entre.
 */
export const getRandomMorse = (): MorseItem => {
  return morseCodes[Math.floor(Math.random() * morseCodes.length)];
};

/**
 * Creates a promise that resolves after the provided delay.
 *
 * @param delay Delay duration in milliseconds.
 * @returns A promise that resolves once the delay has elapsed.
 */
export const mockApiDelay = (delay: number) => {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
};

/**
 * Builds initials from the first two words in a display name.
 *
 * @param name Display name to convert.
 * @returns Up to two initials, or an empty string when no name is provided.
 */
export const getAvatarTxt = (name: string | undefined) => {
  if (!name) return '';
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
};

/**
 * Formats a timestamp into a compact last-seen label.
 *
 * @param date Timestamp string to format.
 * @returns A relative last-seen label, or a date for older timestamps.
 */
export const formatLastSeen = (date: string, isOnline: boolean = false) => {
  const now = dayjs();
  const target = dayjs(date);

  const minutes = now.diff(target, 'minute');
  const hours = now.diff(target, 'hour');
  const days = now.diff(target, 'day');

  if (isOnline) {
    return 'Just now';
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  if (hours < 24) {
    return `${hours}h ago`;
  }

  if (days === 1) {
    return 'Yesterday';
  }

  if (days < 7) {
    return `${days}d ago`;
  }

  return target.format('DD MMM YYYY');
};

/**
 * Formats a message timestamp for chat list previews.
 *
 * @param date Timestamp string to format.
 * @returns A time for today, weekday for recent messages, date for older messages, or an empty string for missing/invalid input.
 */
export const formatLastMessageAt = (date: string | undefined) => {
  if (!date) return '';

  const target = dayjs(date);
  if (!target.isValid()) return '';

  const days = dayjs().startOf('day').diff(target.startOf('day'), 'day');

  if (days === 0) {
    return target.format('h:mm A'); // 4:12 AM
  }

  if (days === 1) {
    return 'yesterday'; // yesterday
  }

  if (days > 1 && days < 7) {
    return target.format('dddd'); // Monday, Friday
  }

  return target.format('DD/MM/YYYY'); // 24/04/2026
};

/**
 * Formats a message timestamp for compact chat display.
 *
 * @param date - ISO-compatible date string to format.
 * @returns Time in "H:MM A" format
 */
export const formatMsgTime = (date: string) => {
  if (!date) return '';
  const target = dayjs(date);
  if (!target.isValid()) return '';

  return target.format('h:mm A'); // 4:12 AM
};

/**
 * Formats a message date for chat grouping.
 *
 * @param date - ISO-compatible date string to format.
 * @returns Relative date label for recent dates, or "DD/MM/YYYY" for older dates.
 */
export const formatMsgDate = (date: string) => {
  if (!date) return '';
  const target = dayjs(date);
  if (!target.isValid()) return '';

  const days = dayjs().startOf('day').diff(target.startOf('day'), 'day');

  if (days === 0) {
    return 'Today';
  }

  if (days === 1) {
    return 'yesterday'; // yesterday
  }

  if (days > 1 && days < 7) {
    return target.format('dddd'); // Monday, Friday
  }

  return target.format('DD/MM/YYYY'); // 24/04/2026
};

/**
 * Copies text to the clipboard and optionally marks an item as copied for 2 seconds.
 *
 * @param copyText - Text to write to the user's clipboard.
 * @param copiedId - Optional identifier to set while the copied state is active.
 * @param setCopiedId - Optional React state setter used to show and clear copied state.
 */
export const copyToClipboard = async (
  copyText: string,
  copiedId: string = '',
  setCopiedId: Dispatch<SetStateAction<string>> | null = null,
) => {
  try {
    await navigator.clipboard.writeText(copyText);
    if (copiedId && setCopiedId) {
      setCopiedId(copiedId);
      setTimeout(() => setCopiedId(''), 2000);
    }
  } catch (error) {
    console.error('Failed to copy text !!');
  }
};

/**
 * Counts the number of online users in a members list.
 *
 * @param members - Members to inspect. Defaults to an empty list.
 * @returns The total number of members whose `isOnline` flag is true.
 */
export const countOnlineMembers = (members: UserInterface[] = []) => {
  return members.reduce((curOnline, mem) => curOnline + (mem.isOnline ? 1 : 0), 0);
};

/**
 * Fetches a remote asset and converts it into a temporary browser object URL.
 *
 * @param cloudUrl - Remote asset URL to fetch.
 * @returns Blob object URL for local preview/download use, or an empty string on failure.
 */
export const generateLocalUrl = async (cloudUrl: string): Promise<string> => {
  try {
    if (!cloudUrl) return '';
    const response = await fetch(cloudUrl);
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    return blobUrl;
  } catch (error) {
    console.error('Failed to generate local url');
  }
  return '';
};

/**
 * Formats a byte count into a compact human-readable file size.
 *
 * @param bytes - File size in bytes.
 * @returns Formatted size string, or an empty string when no size is available.
 */
export const formatFileSize = (bytes: number | undefined) => {
  if (!bytes) return '';
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${Math.ceil(bytes / 1024)} KB`;
  }

  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  }

  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`;
};

export const formatPlayTime = (duration: number | undefined) => {
  if (!duration) return '';
  return `${Math.floor(duration / 60)
    .toString()
    .padStart(2, '0')}
    :
    ${Math.ceil(duration % 60)
      .toString()
      .padStart(2, '0')}`;
};

/**
 * Downloads a remote file through a generated browser object URL.
 *
 * @param url - Remote file URL.
 * @param fileName - File name to use for the downloaded file.
 */
export const downloadFile = async (url: string | undefined, fileName: string | undefined) => {
  if (!url || !fileName) return;

  const response = await fetch(url);
  const blob = await response.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');

  a.href = blobUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
};

/**
 * Checks whether a message is still inside the delete-for-everyone time window.
 *
 * @param createdAt - Message creation timestamp.
 * @returns True when the message can still be deleted for everyone.
 */
export const canDeleteForEveryone = (createdAt: string) => {
  return Date.now() < new Date(createdAt).getTime() + DELETE_FOR_EVERYONE_WINDOW;
};

/**
 * Writes a cookie with optional expiration, scope, and same-site settings.
 *
 * @param name - Cookie name.
 * @param value - Cookie value.
 * @param options - Cookie attributes to append to the Set-Cookie string.
 */
export const setCookie = (name: string, value: string, options: SetCookieOptions = {}) => {
  const { maxAge, expires, path = '/', domain, secure, sameSite } = options;

  let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (maxAge !== undefined) {
    cookie += `; max-age=${maxAge}`; // in seconds
  }
  if (expires) {
    cookie += `; expires=${expires.toUTCString()}`;
  }
  if (path) {
    cookie += `; path=${path}`;
  }
  if (domain) {
    cookie += `; domain=${domain}`;
  }
  if (secure) {
    cookie += '; secure';
  }
  if (sameSite) {
    cookie += `; samesite=${sameSite}`;
  }

  document.cookie = cookie;
};

/**
 * Removes a cookie by expiring it immediately.
 *
 * @param name - Cookie name to remove.
 * @param path - Cookie path used when deleting the cookie.
 * @param domain - Optional cookie domain used when deleting the cookie.
 */
export const removeCookie = (name: string, path = '/', domain?: string) => {
  document.cookie = `${name}=; max-age=0; path=${path}` + (domain ? `; domain=${domain}` : '');
};

/**
 * Reads a cookie value by name.
 *
 * @param name - Cookie name to read.
 * @returns Decoded cookie value, or null when the cookie is missing.
 */
export const getCookie = (name: string): string | null => {
  const prefix = `${encodeURIComponent(name)}=`;
  const cookie = document.cookie.split('; ').find((c) => c.startsWith(prefix));
  return cookie ? decodeURIComponent(cookie.substring(prefix.length)) : null;
};

/**
 * Reads and parses the user's stored cookie preference settings.
 *
 * @returns Parsed cookie preferences, or null when unavailable or invalid.
 */
export const getCookiesPref = (): CookiesSetting | null => {
  const cookiesPrefsStr = getCookie('cookiesPrefs');
  try {
    if (!cookiesPrefsStr) return null;
    const cookiesPrefs = JSON.parse(cookiesPrefsStr) as CookiesSetting;
    return cookiesPrefs;
  } catch (error) {
    return null;
  }
};

/**
 * Checks whether the user has allowed functional cookies.
 *
 * @returns True when functional cookies are enabled in stored preferences.
 */
export const functionalCookiesAllowed = (): boolean => {
  const cookiesPref = getCookiesPref();
  return cookiesPref ? cookiesPref.functional : false;
};

/**
 * Sends a custom analytics event through Google Analytics when gtag is available.
 *
 * @param targetIdOrEventName - Analytics event name or target ID.
 * @param params - Optional event parameters.
 */
export const triggerAnalyticsEvent = (
  targetIdOrEventName: string,
  params?: Record<string, unknown>,
) => {
  if (typeof window.gtag !== 'function') return;
  const cookiesPrefs = getCookiesPref();
  if (!cookiesPrefs?.analytics) {
    // consent not given
    return;
  }
  window.gtag('event', targetIdOrEventName, params);
};

// Add Google tag script (gtag.js) after analytics consent.
export const enableAnalytics = () => {
  // TODO - adding google analytics script is not working so adding it in index.html
  // const GOOGLE_ANALYTICS_MEASUREMENT_ID = 'G-JDQXR9J0VY';
  // const GOOGLE_ANALYTICS_SCRIPT_ID = 'google-analytics-gtag';
  // if (window.gtag) return;
  // // Define these BEFORE loading the script
  // window.dataLayer = window.dataLayer || [];
  // window.gtag = (...args: any[]) => {
  //   window.dataLayer.push(args);
  // };
  // window.gtag('js', new Date());
  // window.gtag('config', GOOGLE_ANALYTICS_MEASUREMENT_ID);
  // const existing = document.getElementById(GOOGLE_ANALYTICS_SCRIPT_ID);
  // if (existing) return;
  // const script = document.createElement('script');
  // script.id = GOOGLE_ANALYTICS_SCRIPT_ID;
  // script.async = true;
  // script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_MEASUREMENT_ID}`;
  // document.head.appendChild(script);
};
