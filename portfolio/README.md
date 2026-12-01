# Portfolio — reproducible project controls demos

Three small, dependency-free JavaScript modules built around synthetic data. These are capability demonstrations, not client case studies.

| Demo | Purpose | Example result |
|---|---|---|
| [Earned value](earned-value.js) | SV, CV, SPI, CPI and CPI-based EAC | PV=100, EV=80, AC=90, BAC=1000 → SPI=0.8, CPI≈0.889, EAC=1125 |
| [BOQ reconciliation](boq-reconciliation.js) | Compare baseline and revised quantities and rates by item ID | Item A: 10 → 15; variance +5 |
| [Action register](action-register.js) | Identify overdue, due-today, upcoming and closed actions | Open action due Nov 30 is overdue on Dec 1 |

## Run

Requires Node.js 18+; no dependencies. From this directory:

```sh
node test.js
```

## Assumptions

- EAC assumes current CPI continues; unavailable ratios are null.
- BOQ quantities/rates use consistent units. Floating-point results are illustrative; production accounting should use integer minor units or decimal arithmetic.
- Dates are explicit ISO calendar dates; closed actions are not flagged as overdue.

Contact: pmcontrolstudio@gmail.com
