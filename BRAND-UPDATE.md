# Elevia Studio website refresh

The main homepage now uses original portfolio logo files, azure-grey and muted gold, local portfolio imagery, actual project descriptions, founders and contact details. The portfolio ZIP was not changed. The existing experimental routes and stories route are retained as-is, not linked from the new homepage; they may still contain placeholder content. The three-step approach and homepage headlines are new editorial copy, not claims of measured results. Contact actions use email/phone links, not a server-side form. Shuruup is represented by a typographic card rather than an invented logo.

Run with Node.js 22 and pnpm:

    pnpm install --frozen-lockfile
    pnpm dev
    pnpm build

New TSX/TS source syntax was checked. Full dependency-aware build and browser rendering were not verified in the editing environment.
