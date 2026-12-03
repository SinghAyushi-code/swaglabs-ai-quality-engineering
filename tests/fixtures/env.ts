/**
 * fixtures/env.ts — fail-fast environment-variable loading and validation
 * (Requirement 2.3).
 *
 * requiredEnv(name) throws a descriptive error if process.env[name] is
 * unset or empty. playwright.config.ts calls
 * REQUIRED_ENV_VARS.forEach(requiredEnv) at module load time, before
 * defineConfig(), so a missing credential fails the run before any
 * browser is launched.
 *
 * No credential value is ever written here — only variable *names*.
 */

export function requiredEnv(name: string): string {
  const value = process.env[name];
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/**
 * All 6 Special_Test_User usernames plus the one shared password, per
 * TST-003 (Test_User_Matrix). Every credential read by a fixture or page
 * object must go through requiredEnv() with one of these names.
 */
export const REQUIRED_ENV_VARS: string[] = [
  'SAUCE_USERNAME_STANDARD',
  'SAUCE_USERNAME_LOCKED',
  'SAUCE_USERNAME_PROBLEM',
  'SAUCE_USERNAME_PERF_GLITCH',
  'SAUCE_USERNAME_ERROR',
  'SAUCE_USERNAME_VISUAL',
  'SAUCE_PASSWORD',
];
