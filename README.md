# Athena's First Birthday Invitation 🎉

A beautiful, premium landing page for a child's first birthday invitation built with **Next.js 13+**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- **Premium Design** - Elegant, modern UI inspired by Framer, Awwwards, and Dribbble
- **Responsive** - Fully responsive across mobile, tablet, and desktop
- **Smooth Animations** - Subtle, elegant animations and transitions
- **Component-Based** - Modular, reusable React components
- **Type-Safe** - Built with TypeScript for enhanced development experience
- **Data-Driven** - Centralized event data in TypeScript files
- **Beautiful Aesthetic** - Soft pastel colors (pink, lavender, cream, white) with gold accents

## 🏗️ Project Structure

```
athena-birthday/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and Tailwind directives
├── components/
│   ├── Hero.tsx            # Hero section with countdown timer
│   ├── About.tsx           # About celebration section
│   ├── EventDetails.tsx    # Event details grid
│   ├── Timeline.tsx        # Event schedule timeline
│   ├── Gallery.tsx         # Responsive photo gallery with lightbox
│   ├── Location.tsx        # Location with embedded Google Maps
│   ├── Rsvp.tsx            # RSVP modal form
│   ├── Countdown.tsx       # Countdown timer component
│   └── Footer.tsx          # Footer with contact info and links
├── data/
│   └── eventData.ts        # Centralized event data
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
└── package.json            # Project dependencies
```

## 🎨 Design Features

### Color Palette
- **Cream**: `#FFFBF5` - Primary background
- **Rose**: `#FFF0F5` - Accent backgrounds
- **Lavender**: `#F3E5F5` - Secondary accent
- **Blush**: `#FFE4E1` - Soft pink tones
- **Gold**: `#D4AF37` - Premium accent
- **Soft Pink**: `#FFB6C1` - Call-to-action color

### Components Included
1. **Hero Section** - Large image, title, subtitle, event details, CTAs, and countdown
2. **About Section** - Celebration introduction with stats
3. **Event Details** - Date, time, venue, dress code, and theme
4. **Event Schedule** - Timeline of party events
5. **Photo Gallery** - Responsive masonry gallery with lightbox modal
6. **Location** - Embedded Google Maps and address information
7. **RSVP Form** - Modal form for guest responses
8. **Footer** - Contact info, social links, and thank-you message

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ or 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Flutter-Shy20/athena-birthday.git
   cd athena-birthday
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Update Event Data
Edit `data/eventData.ts` to customize:
- Child's name and age
- Event title and subtitle
- Event date, time, and location
- About section text
- Timeline events
- Gallery images
- Contact information
- Social media links

Example:
```typescript
export const eventData: EventData = {
  childName: 'Athena',           // Change to child's name
  eventDate: 'September 14th, 2024',
  eventTime: '2:00 PM - 5:00 PM',
  eventLocation: 'Your Venue Name',
  eventAddress: 'Your Full Address',
  heroImage: 'https://your-image-url.jpg',
  // ... customize other fields
};
```

### Customize Colors
Edit `tailwind.config.ts` to modify the color palette and animations:
```typescript
theme: {
  extend: {
    colors: {
      'cream': '#FFFBF5',
      'rose': '#FFF0F5',
      // Customize your palette
    },
  },
}
```

### Update Hero Image
Replace the `heroImage` URL in `eventData.ts` with your own image:
```typescript
heroImage: 'https://your-image-url.com/image.jpg'
```

## ✨ Animation Effects

- `fade-in` - Smooth fade in
- `slide-up` - Slide up entrance
- `float` - Gentle floating motion
- `pulse-soft` - Soft pulsing effect

## 🎯 What Makes This Premium

✨ Whitespace and breathing room  
✨ Large, impactful hero image  
✨ Elegant gradient text effects  
✨ Smooth micro-interactions  
✨ Mobile-first responsive design  
✨ Professional typography hierarchy  
✨ Consistent color psychology  
✨ Premium shadow and backdrop blur effects

## 📱 Responsive Design

The landing page is fully responsive across all device sizes:
- **Mobile**: Optimized layouts for small screens
- **Tablet**: Adjusted spacing and typography
- **Desktop**: Full-featured desktop experience

## ⚙️ Built With

- **Next.js 13+** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - For state management
- **Next.js Image** - Optimized image component

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📦 Dependencies

- `react@^18.2.0` - React library
- `react-dom@^18.2.0` - React DOM
- `next@^13.4.0` - Next.js framework
- `tailwindcss@^3.3.0` - CSS framework
- `typescript@^5.0.0` - TypeScript compiler

## 🎯 Features to Enhance

Consider adding:
- Backend integration for RSVP storage
- Email notifications
- Image upload for custom gallery
- Guest list management
- Thank-you message email automation
- Analytics tracking
- Dark mode support
- Multi-language support

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from premium event websites
- Tailwind CSS for styling utilities
- Next.js team for the amazing framework

## 💬 Support

For questions or issues, please create an issue on the repository.

---

Made with 💕 for Athena's First Birthday Celebration
