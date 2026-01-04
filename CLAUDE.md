# CribbageBoard Shop - Claude Code Instructions

## Project Overview
Website for **CribbageBoard Shop** (www.cribbageboardshop.com)
Custom CNC-carved cribbage boards from Montana's Bitterroot Valley.
**CRIBBAGE BOARDS ONLY** - No charcuterie or other products.

## Owner Information
- **Owner:** James
- **Location:** Bitterroot Valley, Hamilton, Montana
- **Email:** orders@cribbageboardshop.com

## File Structure
```
cribbageboardshop/
├── index.html          # Main website (single page)
├── css/
│   └── styles.css      # All styling
├── js/
│   └── main.js         # Interactions
├── images/
│   ├── hero/           # Hero section images
│   ├── products/       # Product photos
│   ├── wood-samples/   # Wood type samples
│   └── gallery/        # Additional photos
├── CLAUDE.md           # This file
├── README.md           # Project documentation
└── netlify.toml        # Netlify configuration
```

## Quick Update Commands

### Update Product Pricing
Search for `price-amount` class in index.html
Current prices: Classic $85, Custom $110, Montana $125

### Update Contact Email
Search for: `orders@cribbageboardshop.com`
Replace all instances

### Add New Testimonial
Find `testimonials-grid` section in index.html
Copy existing `testimonial-card` div
Update: quote text, stars, author initials, name, location

### Update Hero Image
Find `hero-image-placeholder` div
Replace with: `<img src="images/hero/filename.jpg" alt="Custom cribbage board">`

### Add Product Image
Find `product-image-placeholder` divs (3 total)
Replace with actual `<img>` tag

### Update Turnaround Time
Search for: `2-3` or `2-3 Week`
Replace with new timeframe

### Update Wood Sample Images
Find `wood-sample-placeholder` divs
Replace with actual images

## Image Specifications
- **Hero:** 800x600px minimum, landscape
- **Products:** 600x450px, 4:3 ratio
- **Wood samples:** 400x400px, square
- **Format:** JPG or WebP preferred
- **Compress:** Use tinypng.com before uploading

## Color Reference (CSS Variables)
```css
--walnut: #4A3728      /* Primary dark brown */
--maple: #F5E6D3       /* Light background */
--cherry: #8B4513      /* Accent warm brown */
--brass: #C9A962       /* Gold highlight */
--cream: #FFFEF7       /* Text background */
```

## Typography
- **Display Font:** Playfair Display (headings)
- **Body Font:** Source Sans 3 (paragraphs)

## Form Handling
Forms use Netlify Forms (data-netlify="true")
Submissions go to Netlify dashboard
Can set up email notifications in Netlify settings

## Deployment
- Push to GitHub `main` branch
- Netlify auto-deploys within 1-2 minutes
- Preview at: [your-site].netlify.app

## Testing Checklist
- [ ] Mobile responsive (test on phone)
- [ ] All navigation links work
- [ ] Contact form submits
- [ ] Images load properly
- [ ] Page loads under 3 seconds

## Common Issues

**Images not showing:**
- Check file path (case-sensitive)
- Ensure file is in correct folder
- Verify file extension matches

**Form not submitting:**
- Ensure `data-netlify="true"` attribute present
- Check hidden form-name input field
- Deploy to Netlify (forms don't work locally)

**Styles not updating:**
- Hard refresh (Ctrl+Shift+R)
- Clear browser cache
- Check CSS file is saved
