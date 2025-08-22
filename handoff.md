# Instance Labels

Instance labels are used to categorize and differentiate between various types of instances. They are designed to be easily readable and accessible, with a high contrast ratio between the text and background colors. The change in design is aimed at improving readability and accessibility, while maintaining a clean and modern aesthetic.

## Base CSS

```css
.Instance-labels {
  font-family: Poppins;
  font-weight: 500;
  line-height: 12px;
  font-size: 10px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  border-radius: 16px;
  padding: 2px 6px;
}
```

## Variants

### On-demand

```css
.Instance-labels--on-demand {
  background-color: var(--Primary_Blue-100);
  color: var(--Indigo-800);
}
```

Accessibility WCAG ratio: 7.1:1

Usage: Use this label for on-demand instances.

### Spot

```css
.Instance-labels--spot {
  background-color: var(--Indigo-800);
  color: var(--white);
}
```

Accessibility WCAG ratio: 7.1:1

Usage: Use this label for spot instances.

### Fallback

```css
.Instance-labels--fallback {
  background-color: var(--Mellow_Yellow-400);
  color: var(--Brown-600);
}
```

Accessibility WCAG ratio: 4.5:1

Usage: Use this label for fallback instances.

### Reserved

```css
.Instance-labels--reserved {
  background-color: var(--Aqua-600);
  color: var(--Indigo-800);
}
```

Accessibility WCAG ratio: 4.5:1

Usage: Use this label for reserved instances.

## JSX Example

```jsx
<InstanceLabels type="on-demand" />
<InstanceLabels type="spot" />
<InstanceLabels type="fallback" />
<InstanceLabels type="reserved" />
```