![Milap Shah | VAPT Portfolio](banner.svg)

[**Open interactive portfolio ↗**](https://milapshah786.github.io/VAPT-Portfolio/)

# Milap Shah | Security assessment portfolio

**6+ years in cybersecurity · 250+ assessments across web, internal applications and networks**  
Selected anonymized and generalized work, alongside explicitly labelled illustrative scenarios.

[Sample report](Security-Assessment.pdf) · [32-point review checklist](review-checklist.csv) · [27-item register](finding-register.csv) · [Interactive presentation](https://milapshah786.github.io/VAPT-Portfolio/)

## Cloud configuration reviews

[Explore the six reviews](https://milapshah786.github.io/VAPT-Portfolio/#cloud) · Three AWS and three Azure cases. The first review is anonymized. The other five use illustrative scenarios and proposed verification steps.

| Cloud | Review | Report | Checklist and findings |
|---|---|---|---|
| AWS | [Multi-service configuration](https://milapshah786.github.io/VAPT-Portfolio/cloud-review.html) | [PDF](AWS-Cloud-Review.pdf) | [Checklist](cloud-checklist.csv) · [Register](cloud-review.csv) |
| AWS | [Production release permissions](https://milapshah786.github.io/VAPT-Portfolio/#aws-release) | [PDF](aws-release.pdf) | [CSV](aws-release.csv) |
| AWS | [Order recovery and backups](https://milapshah786.github.io/VAPT-Portfolio/#aws-recovery) | [PDF](aws-recovery.pdf) | [CSV](aws-recovery.csv) |
| Azure | [Workforce and guest access](https://milapshah786.github.io/VAPT-Portfolio/#azure-access) | [PDF](azure-access.pdf) | [CSV](azure-access.csv) |
| Azure | [Patient portal configuration](https://milapshah786.github.io/VAPT-Portfolio/#azure-app) | [PDF](azure-app.pdf) | [CSV](azure-app.csv) |
| Azure | [Finance exports and retention](https://milapshah786.github.io/VAPT-Portfolio/#azure-data) | [PDF](azure-data.pdf) | [CSV](azure-data.csv) |

## Sample engagement: release decision

The generalized assessment contains 4 Critical, 7 High, 6 Medium and 10 Low findings. Original closure is unverified. Hold release until critical access boundaries are independently validated.

[Classified technical register](findings.html) · [CSV](technical-findings.csv). Classifications are editorial mappings from generalized source descriptions; CVSS vectors are not assigned without evidence. The original report and register remain unchanged.

## Selected project briefs

### Multi-role operations portal (Web + API)

*Generalized report* · **Can a restricted user make decisions reserved for an administrator?**

I separate what the interface displays from what the service permits. The review found inconsistent role and ownership decisions. Require a signed role matrix and independent retest before release.

### Employee offboarding (Internal applications)

*Illustrative* · **Does deactivation in the central directory end access everywhere?**

Reconcile a fictional departure roster with application accounts. An active local account would remain a separate exception. Record the effective exit time and the last revocation across every system.

### Office and cloud connectivity (Network)

*Illustrative* · **Do approved network boundaries match actual business needs?**

Compare the authorized traffic matrix, rule ownership and change approvals. Separate expired exceptions from approved service dependencies. Require a business owner and expiry for each remaining exception.

### SaaS tenant privacy (Web + API)

*Illustrative* · **Can a team export only the records it owns?**

Compare export fields and recipients with the privacy matrix. A correctly filtered screen does not guarantee that a background export has the same restrictions. Require tenant and field-level review evidence for the export itself.

### Expense approvals (Internal applications)

*Illustrative* · **Can the same individual initiate and approve a payment?**

Compare delegation records, effective permissions and approval history. Two job titles can still resolve to one user. Confirm that the service records two independent decisions.

### Infrastructure patch assurance (Network)

*Illustrative* · **Is a reported service version enough to request an emergency patch?**

Reconcile vendor support notices with installed package revisions and backport records. A banner alone can overstate exposure. Request build evidence and track unsupported software separately.

### Account recovery (Web + API)

*Illustrative* · **When does a recovered account regain full authority?**

Compare the identity policy with recorded verification events and the service state. Include expiry and revocation expectations. Sign off only when the full recovery journey matches policy.

### Customer support access (Internal applications)

*Illustrative* · **Does temporary support access actually expire?**

Compare delegation windows with role and activity records. Require approval for extensions and flag unowned access. Retain an expiry record and reviewer decision for each exception.

## How my approach evolved

- **Early practice · Build a reliable baseline.** I started with asset coverage, configuration reviews and web checklists. My forensic background made me record where each observation came from.
- **As applications grew · Review the complete workflow.** I added role and ownership matrices. For example, a user may be unable to change a record on screen while a background operation still has broader authority.
- **Cloud and SaaS · Follow the data across systems.** I expanded the review to tenant boundaries, exports, service identities and staging data. I separate customer responsibilities from provider controls.
- **Current practice · Make remediation verifiable.** I now define closure criteria before handover. I link the original observation to a build, decision record and independent retest. For AI features, I also compare generated claims with the authoritative application state.

## Methods and tools

- **Burp Suite and OWASP ZAP.** Review authorized application traffic and document discrepancies. Remove session material before sharing evidence.
- **Postman and browser developer tools.** Compare service responses, documented contracts and visible workflow state.
- **Network and cloud review.** Reconcile authorized asset inventories, configuration exports, access approvals and patch records.
- **OWASP WSTG, ASVS and API Security Top 10.** Use WSTG for coverage, ASVS for expected requirements and the API risk categories to organize review priorities.
- **NIST SP 800-115 and CWE.** Plan scope and reporting, then classify recurring root causes. Keep a business-impact rationale alongside the severity.

## Using the review checklist

Agree the scope, operating window and stop conditions before work begins. Choose applicable rows, record an owner and retain sanitized evidence references. Use Pass, Finding, Not evaluated or Out of scope with a reason. Keep the original result and retest decision separate. No checklist row is pre-marked as passed.

## Presentation

The interactive presentation opens in a browser. No installation is required.

[OWASP WSTG](https://owasp.org/www-project-web-security-testing-guide/) · [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) · [OWASP API Security](https://owasp.org/www-project-api-security/) · [NIST SP 800-115](https://doi.org/10.6028/NIST.SP.800-115)


## Viewing the site

Open index.html in a browser or publish from the main branch root with GitHub Pages.


## Contact

[Email](mailto:milapshah1412@gmail.com) · [LinkedIn](https://www.linkedin.com/in/milapshah1412/) · [GitHub](https://github.com/milapshah786)

## More work

[Compliance](https://milapshah786.github.io/Compliance-GRC/) · [Tools](https://milapshah786.github.io/AI-Automation-Tools/) · [AI/LLM](https://milapshah786.github.io/AI-LLM-Security-Testing/)

## Expanded project library

[View the detailed VAPT & Cloud case studies](https://milapshah786.github.io/VAPT-Portfolio/case-studies.html#library). Each entry distinguishes original source evidence from illustrative acceptance criteria, and records control objectives, potential assessment challenges and recommended defensive resolutions. No new client results or independent retest outcomes are claimed.
