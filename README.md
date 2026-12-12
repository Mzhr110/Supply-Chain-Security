# Software Supply-Chain Security: Dependency Audit and SBOM

University Information Security project, Group 11

## Group Members
- Mazhar Abbass (00000460215)
- Muhammad Saffiullah (00000567075)

## What this project does
1. Builds a small Node.js/Express Todo app (sample-app).
2. Lists its direct and transitive dependencies (reports/dependency-inventory.csv).
3. Generates SBOMs with Syft in SPDX and CycloneDX formats (sbom folder).
4. Audits dependencies with npm audit (audit folder).
5. Shows remediation on a separate controlled test project (test-vulnerable-app).
6. Runs an automatic audit check with GitHub Actions (.github/workflows).

## Folders
- sample-app: the Todo application
- test-vulnerable-app: controlled test with an intentionally old lodash, used only to demonstrate fixing
- sbom: SBOM files
- audit: raw npm audit results (before and after)
- reports: CSV files for dependencies, findings and remediation
- scripts: helper script that builds the dependency inventory
- screenshots: evidence for the report
- documentation: the final report
