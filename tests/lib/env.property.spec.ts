/**
 * lib/env.property.spec.ts — property test for fixtures/env.ts
 * (Task 5.2, Property 1).
 *
 * **Property 1: Fail-fast credential validation rejects every incomplete environment**
 * **Validates: Requirements 2.3**
 *
 * This verifies fixtures/env.ts's requiredEnv(), a pure function with no
 * browser dependency, so — like money.property.spec.ts and
 * expectedToFail.property.spec.ts — it lives under tests/lib/ and runs via
 * lib/playwright.config.ts, which does not call REQUIRED_ENV_VARS.forEach
 * (requiredEnv) at module load time the way the root tests/playwright.config.ts
 * does. No credential environment variables need to be set to run this file.
 *
 * No Special_Test_User username or SAUCE_PASSWORD literal is used anywhere
 * in this file — all values are arbitrary, fast-check-generated strings
 * standing in for "some non-empty value", never a real credential.
 */

import { test, expect } from '@playwright/test';
import fc from 'fast-check';
import { requiredEnv, REQUIRED_ENV_VARS } from '../fixtures/env';

// Arbitrary non-empty "value" standing in for a credential. Never a real
// username or password — just a generated string used to populate
// process.env for the duration of one property-test run.
const nonEmptyValue = fc.string({ minLength: 1 });

test.describe('Property 1: fail-fast credential validation rejects every incomplete environment', () => {
  test('requiredEnv throws naming the variable whenever it is missing or empty', async () => {
    fc.assert(
      fc.property(
        // One arbitrary subset of REQUIRED_ENV_VARS to mark "present" with
        // an arbitrary non-empty value; every variable NOT in this subset
        // is left missing or set to an empty string.
        fc.subarray(REQUIRED_ENV_VARS),
        fc.boolean(),
        fc.array(nonEmptyValue, { minLength: REQUIRED_ENV_VARS.length, maxLength: REQUIRED_ENV_VARS.length }),
        (presentVars, missingAsEmptyString, values) => {
          const originalValues: Record<string, string | undefined> = {};
          for (const name of REQUIRED_ENV_VARS) {
            originalValues[name] = process.env[name];
          }

          try {
            REQUIRED_ENV_VARS.forEach((name, index) => {
              if (presentVars.includes(name)) {
                process.env[name] = values[index];
              } else if (missingAsEmptyString) {
                process.env[name] = '';
              } else {
                delete process.env[name];
              }
            });

            const missingVars = REQUIRED_ENV_VARS.filter((name) => !presentVars.includes(name));

            for (const name of missingVars) {
              expect(() => requiredEnv(name)).toThrow(
                new RegExp(`Missing required environment variable: ${name}`),
              );
            }

            for (const name of presentVars) {
              expect(requiredEnv(name)).toBe(process.env[name]);
            }
          } finally {
            for (const name of REQUIRED_ENV_VARS) {
              const original = originalValues[name];
              if (original === undefined) {
                delete process.env[name];
              } else {
                process.env[name] = original;
              }
            }
          }
        },
      ),
      { numRuns: 100 },
    );
  });
});
