# Portfolio Website

Live site: https://peer-iq.vercel.app/

A modern, animated, fully responsive portfolio website built with React.js, Tailwind CSS, and Framer Motion. Designed for a 3rd-year Computer Science student showcasing frontend and backend development skills.

## 🚀 Features

- **Modern Design**: Clean, dark mode interface with glassmorphism effects
- **Smooth Animations**: Framer Motion powered animations throughout
- **Custom Cursor**: Animated cursor that enlarges on hover (desktop only)
- **Fully Responsive**: Mobile-first approach with tablet and desktop layouts
- **Interactive Sections**:
  - Hero section with typing animation
  - About Me with education details
  - Skills with animated progress bars
  - Projects with hover effects
  - Experience timeline
  - Contact form with validation

## 🛠️ Tech Stack

- **React.js** (Vite) - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Intersection Observer** - Scroll-triggered animations
- **Lucide Icons** - Beautiful icon library

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Portifolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
Portifolio/
├── public/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Change "Your Name" to your actual name
   - Update the typing text if needed

2. **About Section** (`src/components/About.jsx`):
   - Update education details (university, GPA, dates)
   - Modify the introduction text
   - Add/remove technologies

3. **Skills Section** (`src/components/Skills.jsx`):
   - Update skill levels (percentage)
   - Add/remove skills
   - Modify categories

4. **Projects Section** (`src/components/Projects.jsx`):
   - Replace project data with your actual projects
   - Update GitHub and live demo links
   - Change project images (update URLs)

5. **Experience Section** (`src/components/Experience.jsx`):
   - Add your internships, certifications, hackathons
   - Update dates and descriptions

6. **Contact Section** (`src/components/Contact.jsx`):
   - Update email address
   - Add your social media links
   - Connect form to a backend service (optional)

### Styling

- **Colors**: Modify `tailwind.config.js` to change the color scheme
- **Animations**: Adjust animation variants in component files
- **Dark Mode**: Currently set as default, can be modified in `index.html`

## 🎯 Key Features Explained

### Custom Cursor
The custom cursor automatically disables on mobile devices (screens ≤ 768px) via CSS media queries. It enlarges when hovering over interactive elements like buttons and links.

### Scroll Animations
Uses `react-intersection-observer` to trigger animations when sections come into view. Each section has fade and slide animations.

### Responsive Design
- Mobile: Single column layout, hamburger menu
- Tablet: 2-column grids where appropriate
- Desktop: Full multi-column layouts

## 📝 Notes

- Replace placeholder images in the Projects section with your actual project screenshots
- Update all placeholder links (GitHub, LinkedIn, etc.) with your real profiles
- The contact form is wired to Formspree (client-side). To change providers or use a server proxy, edit `src/components/Contact.jsx` and add a serverless function if needed.
- Resume download button needs to be connected to your actual resume file

## 🔧 Development Tips

- Use `npm run dev` for hot-reload during development
- Check browser console for any warnings
- Test on multiple screen sizes to ensure responsiveness
- Customize animations timing in component files if needed

## 📄 License

This project is open source and available for personal use.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Icons from [Lucide](https://lucide.dev/)

---

**Happy Coding! 🚀**

