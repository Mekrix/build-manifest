export declare const SPEC_VERSION: string;
export interface CheckIssue { code: string; severity: 'error' | 'warning'; message: string; remediation?: string; [k: string]: unknown }
export type CheckResult =
  | { valid: false; spec_version: string; errors: { path: string; message: string }[] }
  | { valid: true; spec_version: string; orderable: boolean; next_step: string;
      items: { item_index: number; capabilities: { id: string; provider: string; status: string }[]; issues: CheckIssue[]; warning?: string }[] };
/** Validate a build manifest offline: schema, file-free design checks and capability matching. No network calls. */
export declare function checkManifest(manifest: unknown): CheckResult;
