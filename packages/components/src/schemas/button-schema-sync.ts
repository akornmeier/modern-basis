/**
 * Synchronous button validation with attribute warnings
 * For testing and environments where async imports aren't available
 */
import { z } from 'zod';
import { buttonPropsSchema } from './button-schema.js';
import { validateHTMLAttributes, logAttributeWarnings } from './attribute-warnings.js';

export function validateButtonPropsWithWarningsSync(
  props: unknown,
  options: {
    enableWarnings?: boolean;
    logLevel?: 'silent' | 'warn' | 'error';
    throwOnConflicts?: boolean;
  } = {}
) {
  // Use passthrough schema to allow extra attributes for warning checking
  const passthroughSchema = buttonPropsSchema.passthrough();
  const schemaResult = passthroughSchema.safeParse(props);

  // Then check for visual attribute conflicts
  if (options.enableWarnings !== false && schemaResult.success && typeof props === 'object' && props !== null) {
    const warnings = validateHTMLAttributes(props, options);

    if (warnings.length > 0) {
      logAttributeWarnings(warnings, 'ModernButton', options);

      if (options.throwOnConflicts) {
        return {
          success: false,
          error: {
            issues: warnings.map(w => ({
              code: 'custom' as const,
              path: [w.attribute],
              message: `${w.message}. ${w.suggestion}`
            }))
          }
        };
      }
    }
  }

  return schemaResult;
}