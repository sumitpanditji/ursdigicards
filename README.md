# digiCards - Digital Invitation Cards Platform

A beautiful, modern, and responsive website for browsing, previewing, and purchasing digital invitation card templates for various occasions.

## 🎨 Features

- **Modern Design**: Clean, playful design with primary color #F29833
- **Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion animations throughout the site
- **Interactive Components**: Hover effects, transitions, and micro-interactions
- **Complete E-commerce Flow**: Browse, filter, view details, and purchase templates

## 📄 Pages Included

- **Home Page**: Hero section, categories, best sellers, testimonials
- **Templates Page**: Grid layout with filters and search
- **Template Detail Page**: Full preview, customization, and purchase
- **Categories Page**: Beautiful category banners with filtering
- **Contact Page**: Contact form and business information
- **About Page**: Company story, team, and values
- **Testimonials Page**: Customer reviews and ratings
- **Gallery Page**: Masonry layout with lightbox
- **Login/Signup Pages**: User authentication forms

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **TailwindCSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **React Router DOM**: Client-side routing
- **Google Fonts**: Poppins and Lobster Two fonts

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:3000`

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Friendly**: Large buttons and touch targets
- **Flexible Layouts**: Grid and flexbox for responsive layouts

## 🎨 Design System

### Colors
- **Primary**: #F29833 (Orange)
- **Secondary**: Light cream/white
- **Gradients**: Primary to orange-500

### Typography
- **Headings**: Lobster Two (playful, cursive)
- **Body**: Poppins (clean, modern)
- **Sizes**: Responsive typography scale

### Components
- **Buttons**: Gradient primary, secondary with hover effects
- **Cards**: Rounded corners, shadows, hover animations
- **Forms**: Clean inputs with focus states
- **Navigation**: Sticky header with smooth scrolling

## 🔧 Customization

### Adding New Templates
Edit `src/data/templates.js` to add new template data:

```javascript
{
  id: 9,
  title: "New Template",
  category: "Birthday",
  price: 1327, // ₹1327
  image: "image-url",
  description: "Template description",
  popular: false,
  featured: true
}
```

### Adding New Categories
Update the categories array in `src/data/templates.js`:

```javascript
{
  id: 7,
  name: "New Category",
  image: "category-image-url",
  count: 5
}
```

### Styling Customization
- Edit `tailwind.config.js` for theme customization
- Modify `src/index.css` for global styles
- Update component styles in individual files

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🌟 Key Features Implemented

✅ **Hero Section**: Animated banner with CTA buttons  
✅ **Category Browsing**: Beautiful category cards with hover effects  
✅ **Template Grid**: Responsive grid with filters and sorting  
✅ **Template Details**: Full preview with customization options  
✅ **Testimonials**: Slider with customer reviews  
✅ **Gallery**: Masonry layout with lightbox  
✅ **Contact Form**: Working form with validation  
✅ **About Page**: Company story and team section  
✅ **Responsive Design**: Mobile-first approach  
✅ **Smooth Animations**: Framer Motion throughout  
✅ **Navigation**: Sticky header with smooth scrolling  
✅ **Back to Top**: Floating button for easy navigation  

## 🎯 Future Enhancements

- **Payment Integration**: Stripe/PayPal integration
- **User Dashboard**: Account management and saved designs
- **Custom Design Tool**: In-browser template editor
- **Email Integration**: Send invitations directly
- **Analytics**: Track template popularity and user behavior
- **Dark Mode**: Theme switching functionality
- **Multi-language**: Internationalization support

## 📞 Support

For questions or support, please contact us through the Contact page or email hello@digicards.com.

---

**digiCards** - Create & Share Beautiful Digital Cards Instantly 🎉
