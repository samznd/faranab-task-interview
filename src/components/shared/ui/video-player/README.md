# Video Player Component

A fully accessible, responsive video player component with a custom play button overlay and text positioning, designed to match the immobilien brand aesthetic.

## Features

### ✅ **Design Features**
- **Custom Play Button**: Large, centered play button with hover effects
- **Overlay Text**: Configurable text positioning (top-left, top-right, bottom-left, bottom-right)
- **Grayscale Thumbnail**: Black and white thumbnail image with smooth transitions
- **Responsive Design**: Mobile-first approach with proper aspect ratios
- **Smooth Transitions**: CSS transitions for all interactive elements
- **Loading States**: Visual feedback during video loading

### 🔒 **Security Features**
- **Blob URL Streaming**: Videos loaded as blob URLs to prevent direct URL access
- **Right-Click Protection**: Disabled context menu and right-click functionality
- **Keyboard Shortcut Blocking**: Prevents common download shortcuts (Ctrl+S, F12, etc.)
- **Text Selection Disabled**: Prevents text selection and dragging
- **Video Controls Disabled**: No native video controls to prevent downloading
- **Picture-in-Picture Disabled**: Prevents video extraction through PiP
- **Custom Protection Messages**: Configurable alerts for protection violations

### 🎯 **Accessibility Features**
- **Keyboard Navigation**: Full keyboard support (Enter/Space to play/pause)
- **ARIA Labels**: Comprehensive labeling for screen readers
- **Focus Management**: Proper focus indicators and focus trapping
- **Screen Reader Support**: Descriptive labels and live regions
- **Semantic HTML**: Proper use of semantic elements

### 🎨 **Customization Options**
- **Play Button Sizes**: Small, medium, and large options
- **Text Positioning**: Four different overlay text positions
- **Custom Styling**: Full className support for custom styling
- **Event Callbacks**: onPlay, onPause, onEnded callbacks
- **Video Controls**: Muted by default, plays inline

## Usage

### Basic Usage (Protected by Default)

```tsx
import VideoPlayer from '@/components/shared/ui/video-player';

<VideoPlayer
  videoSrc="/videos/company-intro.mp4"
  thumbnailSrc="/images/team-photo.jpg"
  thumbnailAlt="Our team"
  overlayText="immobilien"
  title="Company Introduction Video"
  enableProtection={true}
  protectionMessage="This video content is protected"
/>
```

### Advanced Usage

```tsx
<VideoPlayer
  videoSrc="/videos/demo.mp4"
  thumbnailSrc="/images/thumbnail.jpg"
  thumbnailAlt="Demo video thumbnail"
  overlayText="Watch Demo"
  textPosition="bottom-right"
  playButtonSize="lg"
  className="border-4 border-primary shadow-2xl"
  onPlay={() => console.log('Video started')}
  onPause={() => console.log('Video paused')}
  onEnded={() => console.log('Video ended')}
  title="Product Demo Video"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `videoSrc` | `string` | **required** | URL to the video file |
| `thumbnailSrc` | `string` | **required** | URL to the thumbnail image |
| `thumbnailAlt` | `string` | **required** | Alt text for the thumbnail |
| `overlayText` | `string` | `'immobilien'` | Text to display on the overlay |
| `className` | `string` | `undefined` | Additional CSS classes |
| `title` | `string` | `'Video Player'` | Title for accessibility |
| `muted` | `boolean` | `true` | Whether video is muted by default |
| `playButtonSize` | `'sm' \| 'md' \| 'lg'` | `'lg'` | Size of the play button |
| `textPosition` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-left'` | Position of overlay text |
| `onPlay` | `() => void` | `undefined` | Callback when video starts playing |
| `onPause` | `() => void` | `undefined` | Callback when video is paused |
| `onEnded` | `() => void` | `undefined` | Callback when video ends |
| `enableProtection` | `boolean` | `true` | Enable video protection features |
| `protectionMessage` | `string` | `'Video content is protected'` | Custom message for protection violations |

## Styling

The component uses Tailwind CSS classes and follows the project's design system:

- **Colors**: Uses the project's color palette (primary, white, etc.)
- **Typography**: Follows the Roboto font family
- **Spacing**: Uses consistent spacing scale
- **Transitions**: Smooth transitions for all interactive elements
- **Responsive**: Mobile-first responsive design

## Accessibility

The component is fully accessible and includes:

- **Keyboard Navigation**: Enter or Space key to play/pause
- **ARIA Labels**: Proper labeling for screen readers
- **Focus Indicators**: Clear focus states
- **Semantic HTML**: Proper use of semantic elements
- **Screen Reader Support**: Descriptive text and live regions

## Browser Support

- Modern browsers with HTML5 video support
- Mobile browsers with inline video support
- Graceful degradation for older browsers

## Examples

See `example.tsx` for comprehensive usage examples including:
- Basic usage
- Custom sizing
- Different text positions
- Event callbacks
- Custom styling
