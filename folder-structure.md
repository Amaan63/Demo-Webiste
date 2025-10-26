# Robonic Infotech - Project Folder Structure

```
robonic-infotech/
├── public/
│   ├── images/
│   │   ├── logo.png                    # Company logo
│   │   ├── team/                       # Team member images
│   │   │   ├── member1.jpg
│   │   │   ├── member2.jpg
│   │   │   └── member3.jpg
│   │   └── testimonials/              # Testimonial images
│   │       ├── simson.jpg
│   │       ├── priyambada.jpg
│   │       ├── rajkumar.jpg
│   │       ├── pandey.jpg
│   │       └── manjusha.jpg
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Layout.jsx
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── Stats.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Blogs.jsx
│   │   │   └── Testimonials.jsx
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── SectionTitle.jsx
│   │   │   ├── Card.jsx
│   │   │   └── AnimatedSection.jsx
│   │   └── ui/
│   │       └── ScrollToTop.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AboutUs.jsx
│   │   ├── Services.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Blog.jsx
│   │   ├── Careers.jsx
│   │   └── ContactUs.jsx
│   ├── data/
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   ├── blogs.js
│   │   └── stats.js
│   ├── utils/
│   │   └── animations.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html
```

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install framer-motion lucide-react react-router-dom
   ```

2. **Place images in appropriate folders:**
   - Logo: `public/images/logo.png`
   - Team images: `public/images/team/`
   - Testimonial images: `public/images/testimonials/`

3. **Run development server:**
   ```bash
   npm run dev
   ```
