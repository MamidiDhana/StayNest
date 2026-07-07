# RentPar Installation & Setup Guide

Complete step-by-step guide to get RentPar running on your machine.

## ✅ Prerequisites

Before you begin, make sure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **pnpm** (recommended)
- **Git** (optional, for cloning repositories)
- **Code Editor** (VS Code recommended)

### Check if Node.js is installed:
```bash
node --version
npm --version
```

## 📥 Installation Steps

### Option 1: Using ZIP File (Easiest)

1. **Download the project**
   - Download the RentPar ZIP file
   - Extract it to your desired location
   - Open terminal/command prompt in the extracted folder

2. **Install dependencies**
   ```bash
   npm install
   ```
   Wait for all packages to install (this may take 2-3 minutes)

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The application will automatically open at `http://localhost:3000`
   - If not, manually visit `http://localhost:3000` in your browser

### Option 2: Using Git (For Developers)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rentpar-travel-booking
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open `http://localhost:3000` in your browser

### Option 3: Using pnpm (Faster)

If you prefer pnpm (faster than npm):

1. **Install pnpm** (if not already installed)
   ```bash
   npm install -g pnpm
   ```

2. **Extract project and navigate to folder**
   ```bash
   cd rentpar-travel-booking
   ```

3. **Install dependencies**
   ```bash
   pnpm install
   ```

4. **Start server**
   ```bash
   pnpm dev
   ```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
- Hot reload enabled (changes reflect immediately)
- Suitable for development and testing
- Runs at `http://localhost:3000`

### Production Build
```bash
npm run build
```
- Optimizes code for deployment
- Creates `dist` folder with minified files
- Smaller file sizes for faster loading

### Preview Production Build
```bash
npm run preview
```
- Tests the production build locally
- Useful before deploying

## 🌐 Access the Application

Once running, the application has these pages:

| Page | URL | Description |
|------|-----|-------------|
| Home | http://localhost:3000 | Landing page with featured content |
| Hotels | http://localhost:3000/hotels | Browse and search hotels |
| Buses | http://localhost:3000/buses | Book bus tickets |
| Rentals | http://localhost:3000/rentals | Find rental properties |
| Booking | http://localhost:3000/booking | Complete booking form |
| About | http://localhost:3000/about | About company |
| Contact | http://localhost:3000/contact | Contact information |

## 🐛 Troubleshooting

### 1. Port 3000 Already in Use
**Problem**: `Port 3000 is already in use`

**Solution**:
```bash
# Use a different port
npm run dev -- --port 3001
```
Then access at `http://localhost:3001`

### 2. npm Command Not Found
**Problem**: `npm: command not found`

**Solution**:
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal/command prompt
- Try again: `npm --version`

### 3. Module Not Found Error
**Problem**: `Cannot find module 'react'` or similar

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### 4. Dependencies Installation Takes Too Long
**Problem**: npm install is very slow

**Solution**:
- Use pnpm instead (faster): `npm install -g pnpm && pnpm install`
- Clear npm cache: `npm cache clean --force`
- Try using a different npm registry

### 5. Build Fails
**Problem**: `npm run build` shows errors

**Solution**:
```bash
# Clear cache and rebuild
rm -rf dist
npm run build
```

### 6. Port Permission Denied (Linux/Mac)
**Problem**: `EACCES: permission denied`

**Solution**:
```bash
# Use a higher port number
npm run dev -- --port 8000
```

### 7. Git Clone Issues
**Problem**: `git: command not found` or clone fails

**Solution**:
- Install Git from [git-scm.com](https://git-scm.com/downloads)
- Or manually download the ZIP file instead

## 📦 NPM Commands Reference

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm install          # Install dependencies
npm update           # Update packages to latest
npm list             # List installed packages
```

## 🔧 Project Structure
```
rentpar-travel-booking/
├── src/
│   ├── components/       # Reusable components
│   ├── pages/           # Page components
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Project metadata
├── postcss.config.mjs   # PostCSS config
└── README.md            # Documentation
```

## 🌍 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```
Follow the prompts to deploy your project.

### Deploy to Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm run build
# Push dist folder to gh-pages branch
```

## 💡 Tips & Tricks

### 1. Enable Dark Mode
- Click the moon icon in the navbar to toggle dark mode
- Theme preference is temporarily stored

### 2. Development Tools
- Use browser DevTools (F12 or right-click → Inspect)
- Check Console tab for errors
- Use Network tab to debug API calls

### 3. Edit and See Changes Immediately
- Changes to any file will automatically refresh the browser
- No need to restart the server

### 4. Clear Browser Cache
- If seeing old version of site:
  - Press Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
  - Select "Cached images and files"
  - Clear

## 📝 Next Steps

After installation:

1. **Explore the code**
   - Open `src/pages/Home.jsx` to see the home page structure
   - Check `src/components/Navbar.jsx` for navigation logic

2. **Customize content**
   - Edit colors in `src/index.css`
   - Modify text in page files
   - Add your own data

3. **Add features**
   - Create new components in `src/components/`
   - Add new pages in `src/pages/`
   - Update routing in `src/App.jsx`

4. **Deploy**
   - Run `npm run build` to create production files
   - Follow deployment instructions above

## 📞 Support

If you face any issues:

1. **Check the README.md** for more details
2. **Review console errors** (F12 → Console tab)
3. **Try the troubleshooting section** above
4. **Search online** for the specific error message

## 🎉 You're Ready!

Your RentPar application is now ready to use. Start the dev server and begin exploring!

```bash
npm run dev
```

Happy coding! 🚀
