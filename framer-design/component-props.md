# Component props reference

Auto-generated from the unframer output in `example-framer-app/src/framer/`.
Regenerate after any re-export. These are the props each component accepts;
Framer variables surface here as named props.

Every component is exported two ways:

```jsx
import Button from './framer/button'

<Button.Responsive title="Get Started" />  // follows Framer breakpoints
<Button variant="Primary" title="Get Started" />  // single variant
```

## 20 components

### `achievement-card`

| Prop | Type | Framer label |
|---|---|---|
| `number` | `string` | Number |
| `text` | `string` | Text |

### `award-card`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Desktop' \| 'Mobile'` | Variant |
| `year` | `string` | Year |
| `title` | `string` | Title |
| `shortDescription` | `string` | Short Description |
| `link` | `string` | Link |
| `newTab` | `boolean` | New Tab |

### `blog-card`

| Prop | Type | Framer label |
|---|---|---|
| `image` | `{src: string, srcSet?: string, alt?: string}` | Image |
| `title` | `string` | Title |
| `shortSummary` | `string` | Short Summary |
| `link` | `string` | Link |

### `button`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Primary' \| 'Solid White' \| 'Solid Black'` | Variant |
| `title` | `string` | Title |
| `link` | `string` | Link |
| `newTab` | `boolean` | New Tab |

### `fa-qs-list`

_No configurable props._

### `faq-card`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Closed' \| 'Opened'` | Variant |
| `question` | `string` | Question |
| `answer` | `string` | Answer |

### `feature-card`

| Prop | Type | Framer label |
|---|---|---|
| `title` | `string` | Title |
| `description` | `string` | Description |

### `footer`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Desktop' \| 'Tablet' \| 'Phone'` | Variant |

### `form-button`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Default' \| 'Loading' \| 'Disabled' \| 'Success' \| 'Error'` | Variant |

### `image-comparison-slider`

| Prop | Type | Framer label |
|---|---|---|
| `beforeImage` | `{src: string, srcSet?: string, alt?: string}` | Before Image |
| `afterImage` | `{src: string, srcSet?: string, alt?: string}` | After Image |
| `orientation` | `'Horizontal' \| 'Vertical'` | Orientation |
| `initialPosition` | `number` | Initial Position |
| `dividerColor` | `string` | Divider Color |
| `dividerWidth` | `number` | Divider Width |
| `dividerShadow` | `boolean` | Divider Shadow |
| `showHandle` | `boolean` | Show Handle |
| `handleColor` | `string` | Handle Color |
| `handleSize` | `number` | Handle Size |
| `followCursor` | `boolean` | Follow Cursor |
| `cursorStyle` | `'Resize' \| 'Pointer' \| 'None'` | Cursor Style |

### `navigation-link`

| Prop | Type | Framer label |
|---|---|---|
| `title` | `string` | Title |
| `link` | `string` | Link |
| `newTab` | `boolean` | New Tab |

### `navigation-trigger`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Closed' \| 'Opened'` | Variant |

### `navigation`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Desktop' \| 'Tablet' \| 'Phone'` | Variant |

### `navigations-links`

| Prop | Type | Framer label |
|---|---|---|
| `click` | `Function` | Click |

### `pricing-plans`

| Prop | Type | Framer label |
|---|---|---|
| `variant` | `'Monthly' \| 'Yearly'` | Variant |
| `direction` | `'Horizontal' \| 'Vertical'` | Direction |

### `promo-code`

_No configurable props._

### `reel-carousel`

| Prop | Type | Framer label |
|---|---|---|
| `reels` | `{image: {src: string, srcSet?: string, alt?: string}, date: string, title: string, description: string[]` | Reels |
| `autoPlaySpeed` | `number` | Auto Play Speed |
| `pauseOnHover` | `boolean` | Pause on Hover |
| `theme` | `'Dark' \| 'Light' \| 'Brand' \| 'Minimal' \| 'Custom'` | Theme |
| `backgroundColor` | `string` | Background Color |
| `textColor` | `string` | Text Color |
| `dateColor` | `string` | Date Color |
| `overlayColor` | `string` | Overlay Color |
| `progressColor` | `string` | Progress Color |
| `showDate` | `boolean` | Show Date |
| `showTitle` | `boolean` | Show Title |
| `showDescription` | `boolean` | Show Description |
| `showControls` | `boolean` | Show Controls |
| `titleFont` | `any` | Title Font |
| `descriptionFont` | `any` | Description Font |
| `dateFont` | `any` | Date Font |
| `animationPreset` | `'Smooth' \| 'Quick' \| 'Elegant' \| 'Dynamic'` | Animation Preset |
| `animationTiming` | `number` | Animation Timing |
| `borderRadius` | `number` | Border Radius |
| `contentPadding` | `number` | Content Padding |
| `contentAlignment` | `'Bottom' \| 'Top' \| 'Center' \| 'Bottom Left' \| 'Bottom Right' \| 'Top Left' \| 'Top Right'` | Content Alignment |
| `elementOrder` | `string` | Element Order |
| `contentSpacing` | `number` | Content Spacing |
| `elementSpacing` | `number` | Element Spacing |
| `showArrows` | `boolean` | Show Arrows |
| `arrowType` | `'Chevron' \| 'Arrow' \| 'Triangle' \| 'Circle'` | Arrow Type |
| `arrowPosition` | `'Sides' \| 'Bottom'` | Arrow Position |
| `arrowSize` | `number` | Arrow Size |
| `arrowColor` | `string` | Arrow Color |
| `arrowOpacity` | `number` | Arrow Opacity |
| `progressBarHeight` | `number` | Progress Bar Height |
| `progressBarRadius` | `number` | Progress Bar Radius |

### `section-label`

| Prop | Type | Framer label |
|---|---|---|
| `title` | `string` | Title |

### `social-media-icon`

| Prop | Type | Framer label |
|---|---|---|
| `icon` | `any` | Icon |
| `link` | `string` | Link |

### `testimonial-card`

| Prop | Type | Framer label |
|---|---|---|
| `quote` | `string` | Quote |
| `authorName` | `string` | Author Name |
| `authorRole` | `string` | Author Role |

