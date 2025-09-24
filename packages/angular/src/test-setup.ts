/**
 * Test setup for Angular components
 */

import 'zone.js';
import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';

// Configure Angular testing module
getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);

// Mock for getComputedStyle if needed
if (typeof window !== 'undefined' && !window.getComputedStyle) {
  window.getComputedStyle = () => {
    return {
      getPropertyValue: () => '',
    } as any;
  };
}