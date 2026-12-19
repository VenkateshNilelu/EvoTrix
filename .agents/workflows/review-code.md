---
description: Review EVOTRIX changes for correctness, security, and Ponytail minimalism.
---
# Review Code Workflow
1. Inspect `git diff` across all modified files.
2. Verify Zod validation, RLS/auth guards, and zero secret exposure.
3. Remove duplicated logic, dead code, or unrequested complexity.
4. Confirm all checks passed after the final edit.
