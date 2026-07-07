# RentPar - Travel Booking Platform

A modern, professional travel booking website built with React.js, Vite, and React Router. RentPar provides seamless booking for hotels, buses, and rental properties across India.

## 🌟 Features

- **Multi-service Platform**: Hotels, Bus Booking, and Rental Properties
- **Modern UI/UX**: Responsive design optimized for mobile, tablet, and desktop
- **Dark Mode Toggle**: Built-in dark mode support
- **Real API Integration**: Fetches hotel data from DummyJSON API
- **Smooth Animations**: Hover effects, transitions, and page animations
- **Search & Filter**: Advanced search and filtering capabilities
- **Booking System**: Complete booking form with validation
- **Newsletter Subscription**: Email subscription feature
- **FAQ Section**: Comprehensive frequently asked questions
- **Testimonials**: Customer reviews and ratings
- **Contact Form**: Full-featured contact page with maps placeholder
- **Loading States**: Spinner animations during data fetching
- **Error Handling**: 404 error page and graceful error handling

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx & Navbar.css
│   ├── Footer.jsx & Footer.css
│   ├── HotelCard.jsx
│   ├── BusCard.jsx
│   ├── RentalCard.jsx
│   ├── TestimonialCard.jsx
│   ├── SearchBar.jsx & SearchBar.css
│   ├── FAQ.jsx & FAQ.css
│   ├── Newsletter.jsx & Newsletter.css
│   ├── Loader.jsx & Loader.css
│   └── Card.css (shared card styles)
├── pages/
│   ├── Home.jsx
│   ├── Hotels.jsx
│   ├── Buses.jsx
│   ├── Rentals.jsx
│   ├── Booking.jsx & Booking.css
│   ├── About.jsx & About.css
│   ├── Contact.jsx & Contact.css
│   ├── ErrorPage.jsx
│   └── Pages.css (shared page styles)
├── App.jsx
├── main.jsx
├── index.css
└── index.html

public/
└── (assets and static files)
```

## 📋 Pages Overview

### 1. **Home** (`/`)
- Hero section with call-to-action
- Search bar for quick bookings
- Popular destinations carousel
- Featured hotels from API
- Customer testimonials
- FAQ section
- Newsletter subscription
- Services overview

### 2. **Hotels** (`/hotels`)
- Browse and search hotel inventory
- Filter by price (low/high) and rating
- Hotel cards with images and ratings
- Direct booking option

### 3. **Buses** (`/buses`)
- Bus booking search form
- Filter buses by departure and arrival cities
- Bus route information
- Seat availability
- Duration and pricing

### 4. **Rentals** (`/rentals`)
- Property types: Apartments, Hostels, PGs, Flats
- Filter by property type
- Location and amenities info
- Ratings and pricing

### 5. **Booking** (`/booking`)
- Comprehensive booking form
- Customer information fields
- Date selection
- Room type selection
- Real-time booking summary
- Success confirmation message

### 6. **About** (`/about`)
- Company mission and values
- Key statistics
- Team members
- Services overview

### 7. **Contact** (`/contact`)
- Contact form
- Contact information
- Business hours
- Social media links
- Map placeholder

### 8. **404 Error** (wildcard `*`)
- Custom 404 page
- Navigation links back to main sections

## 🚀 Tech Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Routing**: React Router DOM 6.20.0
- **HTTP Client**: Axios 1.6.2
- **Styling**: CSS3 with CSS Variables
- **JavaScript**: ES6+
- **Package Manager**: pnpm

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- pnpm (recommended) or npm

### Step 1: Clone or Download
```bash
# If you have git
git clone <repository-url>
cd rentpar-travel-booking

# Or extract the downloaded ZIP file
cd rentpar-travel-booking
```

### Step 2: Install Dependencies
```bash
pnpm install
# or
npm install
# or
yarn install
```

### Step 3: Run Development Server
```bash
pnpm dev
# or
npm run dev
```

The application will start at `http://localhost:3000`

### Step 4: Build for Production
```bash
pnpm build
# or
npm run build
```

### Step 5: Preview Production Build
```bash
pnpm preview
# or
npm run preview
```

## 🎨 Customization

### Colors
Edit color variables in `src/index.css`:
```css
:root {
  --primary-color: #0066cc;
  --accent-color: #ff6b35;
  --text-primary: #1a1a1a;
  /* ... more colors */
}
```

### Fonts
Modify font families in `src/index.css`:
```css
body {
  font-family: 'Your Font Name', sans-serif;
}
```

### Data Sources
- Hotel data: Currently using DummyJSON API (`https://dummyjson.com/products`)
- Replace with your own API endpoints by modifying the fetch calls in respective pages

## 🔧 Component API

### HotelCard
```jsx
<HotelCard hotel={{
  id: 1,
  title: "Hotel Name",
  price: 2500,
  rating: 4.5,
  description: "...",
  thumbnail: "image-url"
}} />
```

### BusCard
```jsx
<BusCard bus={{
  id: 1,
  busName: "Bus Name",
  departure: "City 1",
  arrival: "City 2",
  date: "2024-07-15",
  price: 599,
  seats: 5
}} />
```

### RentalCard
```jsx
<RentalCard rental={{
  id: 1,
  type: "Apartment",
  image: "url",
  price: 2500,
  address: "Address",
  rating: 4,
  city: "City",
  state: "State"
}} />
```

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: Below 480px
- **Tablet**: 480px - 768px
- **Desktop**: 768px and above

## 🌓 Dark Mode

Toggle dark mode using the moon/sun icon in the navbar. The theme is stored in the HTML element's `data-theme` attribute.

## 🔗 API Integration

Current implementation uses DummyJSON API for hotel listings. To integrate with your backend:

1. Replace API endpoints in component files
2. Update fetch calls with your API URLs
3. Modify data transformation as needed

Example:
```jsx
const response = await fetch('YOUR_API_ENDPOINT')
const data = await response.json()
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
# Build first
pnpm build

# Drag and drop dist folder to Netlify
# or use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages
```bash
# Update vite.config.js base property
export default defineConfig({
  base: '/rentpar/',
  // ...
})

pnpm build
# Push dist folder to gh-pages branch
```

## 🚀 Future Improvements

1. **Backend Integration**
   - Connect to real database (MongoDB, PostgreSQL, etc.)
   - Implement payment gateway (Stripe, Razorpay)
   - User authentication and profiles

2. **Enhanced Features**
   - Real-time booking availability
   - User reviews and ratings system
   - Wishlist functionality
   - Advanced search filters
   - Email notifications
   - Multiple language support

3. **Performance**
   - Image optimization and lazy loading
   - Code splitting for faster load times
   - Service workers for offline support
   - Progressive Web App (PWA) capabilities

4. **Analytics & SEO**
   - Google Analytics integration
   - Sitemap and meta tags
   - Structured data markup
   - Performance monitoring

5. **Admin Panel**
   - Dashboard for managing bookings
   - User management
   - Analytics and reports
   - Content management

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Use a different port
pnpm dev -- --port 3001
```

### Module not found errors
```bash
# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build fails
```bash
# Clear cache and rebuild
rm -rf dist
pnpm build
```

## 📄 License

This project is created for educational and demonstration purposes.

## 👥 Support

For questions or issues:
- 📧 Email: support@rentpar.com
- 📞 Phone: +91 9876 543 210
- 🕐 Hours: 9 AM - 6 PM IST

## 🎯 Quick Links

- [Home](http://localhost:3000)
- [Hotels](http://localhost:3000/hotels)
- [Buses](http://localhost:3000/buses)
- [Rentals](http://localhost:3000/rentals)
- [About](http://localhost:3000/about)
- [Contact](http://localhost:3000/contact)
- [Booking](http://localhost:3000/booking)

---

**Made with ❤️ for travelers**

Last Updated: July 2024
