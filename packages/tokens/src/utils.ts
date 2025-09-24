/**
 * Token Utility Functions
 * Helper functions for working with design tokens
 */

import type { 
  DesignTokens, 
  TokenValidationResult, 
  TokenKey, 
  TokenValue, 
  TokenCategory 
} from './types';
import { colorTokens } from './colors';
import { sizeTokens } from './sizes';
import { radiusTokens } from './radius';
import { typographyTokens } from './typography';
import { spacingTokens } from './spacing';
import { animationTokens } from './animation';

// Combine all tokens into a single object
export const allTokens: DesignTokens = {
  ...colorTokens,
  ...sizeTokens,
  ...radiusTokens,
  ...typographyTokens,
  ...spacingTokens,
  ...animationTokens,
};

// Get token value by key
export function getToken(key: TokenKey): TokenValue | undefined {
  return allTokens[key];
}

// Get token value with fallback
export function getTokenWithFallback(key: TokenKey, fallback: TokenValue): TokenValue {
  return allTokens[key] || fallback;
}

// Check if token exists
export function hasToken(key: TokenKey): boolean {
  return key in allTokens;
}

// Get all tokens for a category
export function getTokensByCategory(category: TokenCategory): Partial<DesignTokens> {
  const categoryMappings = {
    color: colorTokens,
    size: sizeTokens,
    radius: radiusTokens,
    typography: typographyTokens,
    spacing: spacingTokens,
    animation: animationTokens,
  };
  
  return categoryMappings[category] || {};
}

// Get token category for a given key
export function getTokenCategory(key: TokenKey): TokenCategory | null {
  if (key in colorTokens) return 'color';
  if (key in sizeTokens) return 'size';
  if (key in radiusTokens) return 'radius';
  if (key in typographyTokens) return 'typography';
  if (key in spacingTokens) return 'spacing';
  if (key in animationTokens) return 'animation';
  return null;
}

// Validate individual token
export function validateToken(key: TokenKey, value: TokenValue): boolean {
  const category = getTokenCategory(key);
  if (!category) return false;
  
  switch (category) {
    case 'color':
      return isValidColor(value);
    case 'size':
    case 'spacing':
      return isValidSizeValue(value);
    case 'radius':
      return isValidRadiusValue(value);
    case 'typography':
      return isValidTypographyValue(key, value);
    case 'animation':
      return isValidAnimationValue(key, value);
    default:
      return false;
  }
}

// Validate all tokens
export function validateTokens(tokens: Partial<DesignTokens> = allTokens): TokenValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  Object.entries(tokens).forEach(([key, value]) => {
    const tokenKey = key as TokenKey;
    
    if (!validateToken(tokenKey, value)) {
      errors.push(`Invalid token: ${key} = ${value}`);
    }
    
    // Check for potential issues
    if (typeof value !== 'string') {
      warnings.push(`Token value is not a string: ${key}`);
    }
    
    if (value.includes('undefined') || value.includes('null')) {
      warnings.push(`Token value contains undefined/null: ${key} = ${value}`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// Value validation functions
function isValidColor(value: string): boolean {
  // HSL format
  if (/^hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)$/.test(value)) return true;
  
  // Hex format
  if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(value)) return true;
  
  // RGB format
  if (/^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/.test(value)) return true;
  
  // Named colors (basic set)
  const namedColors = ['white', 'black', 'transparent', 'currentColor'];
  if (namedColors.includes(value)) return true;
  
  return false;
}

function isValidSizeValue(value: string): boolean {
  return /^\d+(\.\d+)?(rem|px|em|%|vw|vh)$/.test(value);
}

function isValidRadiusValue(value: string): boolean {
  return /^(\d+(\.\d+)?(rem|px|em|%)|9999px|0)$/.test(value);
}

function isValidTypographyValue(key: TokenKey, value: string): boolean {
  if (key.includes('font-family')) {
    return value.length > 0 && !value.includes('undefined');
  }
  
  if (key.includes('font-size')) {
    return isValidSizeValue(value);
  }
  
  if (key.includes('font-weight')) {
    return /^(100|200|300|400|500|600|700|800|900|normal|bold)$/.test(value);
  }
  
  if (key.includes('line-height')) {
    return /^\d+(\.\d+)?$/.test(value);
  }
  
  return true;
}

function isValidAnimationValue(key: TokenKey, value: string): boolean {
  if (key.includes('transition')) {
    return /^\d+ms$/.test(value);
  }
  
  if (key.includes('ease')) {
    return value.startsWith('cubic-bezier') || ['linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out'].includes(value);
  }
  
  return true;
}

// Token transformation utilities
export function transformTokens<T>(
  tokens: Partial<DesignTokens>,
  transformer: (key: TokenKey, value: TokenValue) => T
): Record<string, T> {
  const result: Record<string, T> = {};
  
  Object.entries(tokens).forEach(([key, value]) => {
    result[key] = transformer(key as TokenKey, value);
  });
  
  return result;
}

// Convert tokens to different formats
export function tokensToJSON(tokens: Partial<DesignTokens> = allTokens): string {
  return JSON.stringify(tokens, null, 2);
}

export function tokensToJavaScriptModule(tokens: Partial<DesignTokens> = allTokens): string {
  return `export const tokens = ${JSON.stringify(tokens, null, 2)};`;
}

export function tokensToTypeScriptModule(tokens: Partial<DesignTokens> = allTokens): string {
  return `import type { DesignTokens } from './types';

export const tokens: DesignTokens = ${JSON.stringify(tokens, null, 2)};`;
}

// Token filtering utilities
export function filterTokens(
  tokens: Partial<DesignTokens>,
  predicate: (key: TokenKey, value: TokenValue) => boolean
): Partial<DesignTokens> {
  const result: Partial<DesignTokens> = {};
  
  Object.entries(tokens).forEach(([key, value]) => {
    if (predicate(key as TokenKey, value)) {
      result[key as TokenKey] = value;
    }
  });
  
  return result;
}

export function filterTokensByCategory(category: TokenCategory): Partial<DesignTokens> {
  return filterTokens(allTokens, (key) => getTokenCategory(key) === category);
}

export function filterTokensByPrefix(prefix: string): Partial<DesignTokens> {
  return filterTokens(allTokens, (key) => key.startsWith(prefix));
}

// Token search utilities
export function searchTokens(query: string): Array<{ key: TokenKey; value: TokenValue; category: TokenCategory | null }> {
  const results: Array<{ key: TokenKey; value: TokenValue; category: TokenCategory | null }> = [];
  const lowerQuery = query.toLowerCase();
  
  Object.entries(allTokens).forEach(([key, value]) => {
    const tokenKey = key as TokenKey;
    
    if (
      key.toLowerCase().includes(lowerQuery) ||
      value.toLowerCase().includes(lowerQuery)
    ) {
      results.push({
        key: tokenKey,
        value,
        category: getTokenCategory(tokenKey),
      });
    }
  });
  
  return results;
}

// Token comparison utilities
export function compareTokens(tokens1: Partial<DesignTokens>, tokens2: Partial<DesignTokens>): {
  added: TokenKey[];
  removed: TokenKey[];
  changed: Array<{ key: TokenKey; oldValue: TokenValue; newValue: TokenValue }>;
  unchanged: TokenKey[];
} {
  const keys1 = new Set(Object.keys(tokens1) as TokenKey[]);
  const keys2 = new Set(Object.keys(tokens2) as TokenKey[]);
  
  const allKeys = new Set([...keys1, ...keys2]);
  
  const added: TokenKey[] = [];
  const removed: TokenKey[] = [];
  const changed: Array<{ key: TokenKey; oldValue: TokenValue; newValue: TokenValue }> = [];
  const unchanged: TokenKey[] = [];
  
  allKeys.forEach(key => {
    const hasKey1 = keys1.has(key);
    const hasKey2 = keys2.has(key);
    
    if (!hasKey1 && hasKey2) {
      added.push(key);
    } else if (hasKey1 && !hasKey2) {
      removed.push(key);
    } else if (hasKey1 && hasKey2) {
      const value1 = tokens1[key]!;
      const value2 = tokens2[key]!;
      
      if (value1 !== value2) {
        changed.push({ key, oldValue: value1, newValue: value2 });
      } else {
        unchanged.push(key);
      }
    }
  });
  
  return { added, removed, changed, unchanged };
}

// Performance utilities
export function memoizeToken<T>(fn: (key: TokenKey) => T): (key: TokenKey) => T {
  const cache = new Map<TokenKey, T>();
  
  return (key: TokenKey): T => {
    if (cache.has(key)) {
      return cache.get(key)!;
    }
    
    const result = fn(key);
    cache.set(key, result);
    return result;
  };
}

// Memoized token getter for performance
export const getMemoizedToken = memoizeToken(getToken);