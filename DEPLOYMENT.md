# Deployment Guide - Elegance Events

This guide provides step-by-step instructions for deploying the Elegance Events website to production.

## Option 1: Deploy to Vercel (Recommended)

Vercel provides the fastest and easiest deployment for Vite projects.

### Prerequisites
- GitHub account with your repository
- Vercel account (free at vercel.com)

### Steps

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Elegance Events website"
   git push origin main
   ```

2. **Connect Vercel to GitHub**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Click "Import Git Repository"
   - Search for and select your repository

3. **Configure Project Settings**
   - Framework Preset: Vite (should auto-detect)
   - Build Command: `npm run build` (should auto-detect)
   - Output Directory: `dist` (should auto-detect)
   - Install Command: `npm install`

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your project
   - You'll receive a URL like `https://elegance-events.vercel.app`

5. **Configure Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain (e.g., `eleganceevents.com`)
   - Update your domain's DNS settings to point to Vercel

### Auto-Deployment
Once connected, every push to your main branch will automatically trigger a new deployment.

---

## Option 2: Deploy to Netlify

Netlify is another excellent option with automatic deployments and built-in forms.

### Steps

1. **Create a Netlify account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up (free)

2. **Connect your GitHub repository**
   - Click "New site from Git"
   - Select GitHub as your provider
   - Authorize Netlify to access your GitHub
   - Select your repository

3. **Configure Build Settings**
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - (These should auto-detect)

4. **Deploy**
   - Click "Deploy Site"
   - Netlify will build and deploy your project
   - You'll get a URL like `https://elegant-events.netlify.app`

5. **Add Custom Domain**
   - Go to Site Settings → Domain Management
   - Click "Add custom domain"
   - Follow the DNS configuration instructions

### Enable Form Handling
Netlify has built-in form handling - to use it:
1. Add `netlify` attribute to your contact form
2. The form submissions will appear in your Netlify dashboard

---

## Option 3: Manual Deployment

### Build for Production
```bash
npm run build
```
This creates a `dist` folder with optimized production files.

### Deploy to Your Own Server
1. **Using FTP/SFTP**
   ```bash
   # Upload the 'dist' folder to your server's web root
   # Usually public_html or www folder
   ```

2. **Using SSH**
   ```bash
   # Copy files to your server
   scp -r dist/* user@your-server.com:/var/www/html/
   ```

3. **Using Docker**
   ```dockerfile
   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=builder /app/dist /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

---

## Environment Variables

If you need environment variables, create a `.env` file:

```env
VITE_API_URL=https://api.example.com
VITE_APP_NAME=Elegance Events
```

In your code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

**Important**: Only variables prefixed with `VITE_` are exposed to the client.

---

## Post-Deployment Checklist

- [ ] Test all links and navigation
- [ ] Verify responsive design on mobile
- [ ] Check form submissions
- [ ] Test smooth scrolling
- [ ] Verify animations work
- [ ] Check page loading performance
- [ ] Test keyboard navigation (accessibility)
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Configure email notifications for form submissions
- [ ] Test cross-browser compatibility

---

## Performance Tips

1. **Enable GZIP compression** (usually automatic on Vercel/Netlify)
2. **Set up caching headers** for static assets
3. **Monitor Core Web Vitals** using Google PageSpeed Insights
4. **Use a CDN** for faster global delivery (Vercel/Netlify do this automatically)

---

## Troubleshooting

### Build Fails
- Check Node.js version: `node --version` (needs 18+)
- Clear cache: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npx tsc --noEmit`

### Styles Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file is in `dist` folder after build
- Verify Tailwind config is correct

### 404 on Refresh
- For single-page apps, configure server to rewrite routes to index.html
- Vercel/Netlify handle this automatically
- For custom servers, add rewrite rules

---

## Monitoring and Maintenance

### Setup Monitoring
- Use Vercel Analytics (free tier available)
- Monitor performance metrics
- Set up error tracking (Sentry.io)

### Keep Dependencies Updated
```bash
npm outdated  # Check for updates
npm update    # Update packages
```

### Regular Backups
- GitHub is your backup (always push commits)
- Export form submissions regularly

---

## Support

For deployment issues:
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Vite Docs: https://vitejs.dev

---

**Happy deploying! 🚀**
