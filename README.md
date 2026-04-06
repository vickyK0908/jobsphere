# JobSphere - React Job Portal Application

A modern job portal built with React demonstrating core React concepts.

## 🚀 Features

- Browse and search jobs
- Filter by department, experience, and job type
- View detailed job information
- User profile management
- Dark/Light theme toggle
- Responsive design

## 📋 React Concepts Implemented

### 1. React JSX ✅
- JSX syntax used throughout all components
- JavaScript expressions embedded in JSX
- Conditional rendering using `&&` and ternary operators
- Lists rendered using `.map()` with keys

### 2. React Components ✅

#### Functional Components:
- `Home.jsx` - Landing page with search
- `Jobs.jsx` - Job listings with filters
- `JobDetails.jsx` - Detailed job view
- `Profile.jsx` - User profile page
- `Navbar.jsx` - Navigation component
- `JobCard.jsx` - Reusable job card

#### Class Components:
- `Footer.jsx` - Footer with constructor and state

### 3. React Dataflow ✅

#### State Management:
- `useState` for local component state
- Class component state with `this.state`

#### Props:
- Props passed from parent to child components
- `JobCard` receives `job` prop
- `Navbar` receives `brandName` and `tagline` props
- `Footer` receives `email`, `website`, and `companyName` props

#### Props Validation (PropTypes):
- `JobCard.propTypes` - validates job object structure
- `Navbar.propTypes` - validates string props
- `Footer.propTypes` - validates string props
- Default props defined with `defaultProps`

### 4. Styling in React ✅
- External CSS files (`styles.css`, `enhancements.css`)
- CSS classes applied via `className`
- Inline styles using `style={{ }}` attribute
- Conditional class application
- CSS animations and transitions
- Dark/Light theme support

### 5. Hooks and Routing ✅

#### Hooks Used:
- `useState` - State management
- `useEffect` - Side effects (theme persistence)
- `useParams` - URL parameter extraction

#### Routing:
- `BrowserRouter` for routing
- `Routes` and `Route` for route definitions
- `Link` for navigation
- Dynamic routes (`/job/:id`)
- `useParams` for accessing route parameters

### 6. Deploying React Applications ✅
- Production build: `npm run build`
- GitHub Pages deployment configured
- Deploy script: `npm run deploy`

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/jobsphere.git

# Navigate to project directory
cd jobsphere

# Install dependencies
npm install

# Start development server
npm start
```

## 📦 Deployment

### Deploy to GitHub Pages:

1. Update `homepage` in `package.json` with your GitHub username
2. Run:
```bash
npm run deploy
```

### Deploy to Netlify:
1. Run `npm run build`
2. Drag and drop the `build` folder to Netlify

### Deploy to Vercel:
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory

## 📁 Project Structure

```
jobsphere/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Footer.jsx      (Class Component with Constructor)
│   │   ├── JobCard.jsx     (Functional + PropTypes)
│   │   └── Navbar.jsx      (Functional + Hooks + PropTypes)
│   ├── pages/
│   │   ├── Home.jsx        (useState + Animations)
│   │   ├── Jobs.jsx        (useState + Filtering)
│   │   ├── JobDetails.jsx  (useParams + useState)
│   │   └── Profile.jsx     (Animations)
│   ├── data.js             (Mock data)
│   ├── styles.css          (Main styles)
│   ├── enhancements.css    (Additional styles)
│   ├── App.js              (Routing)
│   └── index.js            (Entry point)
└── package.json
```

## 🎨 Technologies Used

- React 19
- React Router DOM 7
- Framer Motion (Animations)
- PropTypes (Validation)
- CSS3 (Styling)
- gh-pages (Deployment)

## 👨‍💻 Author

Vicky Kumar - Frontend Developer
