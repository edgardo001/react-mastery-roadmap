import { onCLS, onLCP, onFID, onFCP, onTTFB } from 'web-vitals';
import { logger } from './logger';

const vitalsStore = {
  CLS: null,
  LCP: null,
  FID: null,
  FCP: null,
  TTFB: null,
};

const listeners = [];

function notify() {
  listeners.forEach((fn) => fn({ ...vitalsStore }));
}

function reportVital(metric) {
  vitalsStore[metric.name] = metric.value;
  logger.info(`Web Vital ${metric.name}: ${metric.value}`, metric, 'WebVitals');
  notify();
}

export function initWebVitals() {
  try {
    onCLS(reportVital);
    onLCP(reportVital);
    onFID(reportVital);
    onFCP(reportVital);
    onTTFB(reportVital);
    logger.info('Web Vitals tracking initialized', null, 'WebVitals');
  } catch (err) {
    logger.error('Failed to initialize Web Vitals', err, 'WebVitals');
  }
}

export function getVitals() {
  return { ...vitalsStore };
}

export function subscribeVitals(fn) {
  listeners.push(fn);
  return () => {
    const idx = listeners.indexOf(fn);
    if (idx !== -1) listeners.splice(idx, 1);
  };
}

export function getVitalRating(name, value) {
  if (value === null) return 'gray';
  switch (name) {
    case 'CLS':
      if (value <= 0.1) return 'green';
      if (value <= 0.25) return 'yellow';
      return 'red';
    case 'LCP':
      if (value <= 2500) return 'green';
      if (value <= 4000) return 'yellow';
      return 'red';
    case 'FID':
      if (value <= 100) return 'green';
      if (value <= 300) return 'yellow';
      return 'red';
    case 'FCP':
      if (value <= 1800) return 'green';
      if (value <= 3000) return 'yellow';
      return 'red';
    case 'TTFB':
      if (value <= 800) return 'green';
      if (value <= 1800) return 'yellow';
      return 'red';
    default:
      return 'gray';
  }
}
