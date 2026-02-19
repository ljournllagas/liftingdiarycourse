# UI Coding Standards

## Component Library

**Only [shadcn/ui](https://ui.shadcn.com/) components are permitted in this project.**

- Do NOT create custom UI components.
- Do NOT use any other component libraries (e.g. MUI, Chakra, Radix primitives directly, etc.).
- All UI must be built exclusively from shadcn/ui components, composed and configured as needed.
- If a shadcn/ui component does not exist for a use case, check the full [shadcn/ui component list](https://ui.shadcn.com/docs/components) before considering any alternative.

### Adding Components

Install shadcn/ui components via the CLI:

```bash
npx shadcn@latest add <component-name>
```

Components are added to `components/ui/` and are owned by the project — they can be modified, but only when strictly necessary and only to the extent required.

---

## Date Formatting

All dates must be formatted using **[date-fns](https://date-fns.org/)**.

### Format

Dates are displayed as: `do MMM yyyy`

| Input        | Output          |
|--------------|-----------------|
| 2025-09-01   | 1st Sep 2025    |
| 2025-08-02   | 2nd Aug 2025    |
| 2026-01-03   | 3rd Jan 2026    |
| 2024-06-04   | 4th Jun 2024    |

### Format pattern
- Day with ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
- Abbreviated month name (3 letters)
- Full year (4 digits)

### Usage

```ts
import { format } from "date-fns";

format(date, "do MMM yyyy");
// e.g. "1st Sep 2025"
```

- Always import `format` (and any other helpers) from `date-fns`.
- Do NOT use `toLocaleDateString`, `Intl.DateTimeFormat`, or any other date formatting approach.
- Do NOT install additional date libraries (e.g. moment, dayjs, luxon).