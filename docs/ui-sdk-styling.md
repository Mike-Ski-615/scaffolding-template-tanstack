# ui-sdk Styling

Read this before adding or changing ui-sdk component styles.

## Style API

Pass ui-sdk visual parameters through `data-*` attributes. Use
`className` only for the caller's layout and composition: width, external
positioning, flex/grid placement, overflow, and responsive visibility.

Business wrappers own their internal visual styles in a CSS Module. They mark
the ui-sdk part with `data-name` when a selector needs to identify the caller's
element. `data-slot` belongs to ui-sdk.

Component state attributes such as `data-open`, `data-highlighted`,
`data-disabled`, `data-pending`, and `data-selected` keep their ui-sdk
semantics.

## Shared Tokens

Shared primitives live in `src/components/ui/tokens.module.css`. Component
modules map their local variables onto those primitives.

### Size

| Token | Height | Padding inline | Font | Line height | Icon |
| --- | ---: | ---: | ---: | ---: | ---: |
| `xs` | `24px` | `8px` | `12px` | `16px` | `12px` |
| `sm` | `28px` | `10px` | `13px` | `18px` | `14px` |
| `md` | `32px` | `10px` | `14px` | `20px` | `16px` |
| `lg` | `36px` | `10px` | `14px` | `20px` | `16px` |
| `xl` | `40px` | `12px` | `16px` | `24px` | `20px` |
| `2xl` | `48px` | `16px` | `16px` | `24px` | `20px` |

Components consume only the fields their anatomy needs. Avatar uses size and
font size; Button uses every field.

### Shape

| Token | Radius |
| --- | ---: |
| `none` | `0` |
| `sm` | `4px` |
| `md` | `8px` |
| `lg` | `12px` |
| `xl` | `16px` |
| `full` | maximum radius |

Button and Input default to `data-size="md"` and `data-shape="md"`. Avatar
defaults to `data-size="md"` and `data-shape="full"`. Omit default values at
call sites.

Unknown values fall back through the component's default variables.

## Variants

Variants are component-owned.

- Button: `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`
- Input and InputGroup: `default`, `filled`, `ghost`, `underline`
- Avatar: no variant

Add a new variant only when the component has a reusable visual treatment.
Use a wrapper CSS Module for one-off composition instead.

## Examples

```tsx
<Button data-size="xl" data-shape="full" data-variant="ghost">
  <PinIcon />
</Button>

<Input data-size="sm" data-shape="md" data-variant="default" />

<Avatar data-size="xl" data-shape="full" />
```

Layout stays outside the visual API:

```tsx
<Button className="w-full" data-size="lg" data-variant="default">
  Continue
</Button>
```

The shared type unions live in
`src/components/ui/data-attributes.ts`.
