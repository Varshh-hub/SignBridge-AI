'use client'

import { useState, useEffect, useMemo } from 'react'
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler'
import { ScrollTextTrain } from '@/components/scroll-text-train'
import { WaveDivider } from '@/components/wave-divider'
import { PageLoader } from '@/components/page-loader'
import { confetti } from '@/components/magicui/confetti'
import {
  ArrowUpRight,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sparkles,
  Eye,
  Sun,
  X,
  FileText,
  Download,
  Loader2,
  Search,
  Code2,
  Brain,
  Database,
  Terminal,
  Cpu,
  GraduationCap,
  Award,
  TrendingUp,
  Layers,
  ArrowRight,
  RotateCcw
} from 'lucide-react'

// --- ACCESSIBLE SVG ICONS FOR GITHUB & LINKEDIN ---
function GithubIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function YoutubeIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" stroke="none" />
    </svg>
  )
}

// --- DATA DEFINITIONS ---

interface SkillGroup {
  number: string
  category: 'all' | 'ai' | 'ml' | 'data' | 'automation' | 'tools'
  title: string
  iconName: string
  summary: string
  items: { name: string; level: 'Core' | 'Advanced' | 'Exploring' }[]
}

const skillGroups: SkillGroup[] = [
  {
    number: '01',
    category: 'data',
    title: 'Programming & Data Foundations',
    iconName: 'Database',
    summary: 'Core language and mathematical foundations for large-scale data manipulation and analytical pipelines.',
    items: [
      { name: 'Python', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'Pandas', level: 'Core' },
      { name: 'NumPy', level: 'Core' },
      { name: 'Advanced Excel', level: 'Core' },
      { name: 'Git & Version Control', level: 'Core' }
    ]
  },
  {
    number: '02',
    category: 'ml',
    title: 'Data Science & Machine Learning',
    iconName: 'Brain',
    summary: 'Exploratory data analysis, statistical modeling, neural network architectures, and visual storytelling.',
    items: [
      { name: 'Exploratory Data Analysis (EDA)', level: 'Core' },
      { name: 'Data Cleaning & Preprocessing', level: 'Core' },
      { name: 'Statistical Inference', level: 'Advanced' },
      { name: 'Scikit-learn', level: 'Core' },
      { name: 'TensorFlow / Keras', level: 'Advanced' },
      { name: 'PyTorch', level: 'Advanced' },
      { name: 'CNNs & Deep Learning', level: 'Advanced' },
      { name: 'Model Evaluation & Tuning', level: 'Core' },
      { name: 'Matplotlib & Seaborn', level: 'Core' },
      { name: 'Power BI', level: 'Advanced' }
    ]
  },
  {
    number: '03',
    category: 'ai',
    title: 'AI & Generative AI Systems',
    iconName: 'Cpu',
    summary: 'Modern large language models, retrieval augmented systems, agentic workflows, and vision intelligence.',
    items: [
      { name: 'Large Language Models (LLMs)', level: 'Advanced' },
      { name: 'Retrieval-Augmented Gen (RAG)', level: 'Advanced' },
      { name: 'Prompt Engineering', level: 'Core' },
      { name: 'LangChain & LangGraph', level: 'Advanced' },
      { name: 'Agentic AI Workflows', level: 'Exploring' },
      { name: 'Computer Vision (OpenCV)', level: 'Advanced' },
      { name: 'NLP & Transformers', level: 'Advanced' }
    ]
  },
  {
    number: '04',
    category: 'automation',
    title: 'Web Scraping & Full-Stack Automation',
    iconName: 'Terminal',
    summary: 'Robust web collectors, dynamic scrapers, lightweight backends, and interactive data dashboards.',
    items: [
      { name: 'BeautifulSoup4', level: 'Core' },
      { name: 'Selenium WebDriver', level: 'Core' },
      { name: 'Dynamic DOM Scraping', level: 'Advanced' },
      { name: 'Streamlit Applications', level: 'Core' },
      { name: 'Flask Microservices', level: 'Advanced' },
      { name: 'JavaScript & HTML5/CSS3', level: 'Core' }
    ]
  },
  {
    number: '05',
    category: 'tools',
    title: 'Deployment, MLOps & Environments',
    iconName: 'Layers',
    summary: 'Tooling, cloud notebooks, virtualization fundamentals, and repository workflows for reproducible ML.',
    items: [
      { name: 'GitHub & CI Basics', level: 'Core' },
      { name: 'Docker Fundamentals', level: 'Exploring' },
      { name: 'Cloud Fundamentals', level: 'Exploring' },
      { name: 'Hugging Face Spaces', level: 'Advanced' },
      { name: 'Render Deployment', level: 'Core' },
      { name: 'Google Colab Pro', level: 'Core' },
      { name: 'Jupyter Notebooks', level: 'Core' },
      { name: 'VS Code IDE', level: 'Core' }
    ]
  }
]

interface Project {
  number: string
  type: string
  title: string
  tagline: string
  description: string
  problem: string
  solution: string
  metrics: { label: string; value: string }[]
  tags: string[]
  visualType: 'cv' | 'vfx' | 'audio' | 'ecg' | 'ml'
  image: string
  githubUrl: string
  liveUrl?: string
}

const projects: Project[] = [
  {
    number: '01',
    type: 'COMPUTER VISION',
    title: 'Real-Time Object Detection and Tracking Using Computer Vision',
    tagline: 'Multi-object tracking, zone monitoring, and speed analytics with YOLO11 & ByteTrack',
    description:
      'Built a real-time object detection and tracking system using YOLO11, OpenCV, and ByteTrack. Implemented multi-object tracking with unique IDs, object counting, trajectory visualization, line-crossing detection, zone monitoring, speed estimation, and real-time performance analytics.',
    problem:
      'Standard frame-by-frame object detectors lack persistent identity assignment, making it difficult to monitor trajectories, zone occupancy, line crossings, and object speed across live video streams.',
    solution:
      'Combined YOLO11 object detection with ByteTrack multi-object tracking and OpenCV analytics to assign unique persistent IDs, render motion trajectories, count objects, detect line crossings, monitor zones, and estimate real-time speed.',
    metrics: [
      { label: 'Detector', value: 'YOLO11' },
      { label: 'Tracker', value: 'ByteTrack' },
      { label: 'Processing', value: 'Real-Time' }
    ],
    tags: ['Python', 'OpenCV', 'YOLO11', 'PyTorch', 'ByteTrack', 'NumPy', 'Pandas'],
    visualType: 'cv',
    image: '/project_img/object-detection-tracking.jpg',
    githubUrl: 'https://github.com/Varshh-hub/CV-END-TO-END'
  },
  {
    number: '02',
    type: 'COMPUTER VISION & VFX',
    title: 'MYSTIC MOTION — Real-Time Hand Tracking & Magic VFX',
    tagline: '21-point hand landmark tracking with 7 procedural character-inspired visual effects',
    description:
      'Developed an interactive real-time computer vision application using MediaPipe and OpenCV to track hand movements through a webcam and generate seven distinct, character-inspired visual effects. Implemented 21-point hand landmark tracking, gesture recognition, dynamic particle-like energy effects, animated mandalas, lightning simulations, and two-hand interactions with a live HUD.',
    problem:
      'Creating responsive, touchless interactive visual effects on a standard webcam requires accurate real-time landmark tracking and low-latency procedural rendering without heavy 3D game engines.',
    solution:
      'Integrated MediaPipe 21-point hand landmark detection and gesture recognition with custom OpenCV procedural graphics—alpha blending, Gaussian blur glow, animated mandalas, lightning simulations, and two-hand interactions—alongside keyboard character switching and a live hand-count/FPS HUD.',
    metrics: [
      { label: 'Landmarks', value: '21-Point' },
      { label: 'VFX Modes', value: '7 Effects' },
      { label: 'Input', value: 'Two-Hand' }
    ],
    tags: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Gesture Recognition', 'Procedural VFX'],
    visualType: 'vfx',
    image: '/project_img/mystic-motion-vfx.jpg',
    githubUrl: 'https://github.com/Varshh-hub/CV-END-TO-END',
    liveUrl: 'https://cv.varshaa.tech'
  },
  {
    number: '03',
    type: 'DEEP LEARNING & AUDIO',
    title: 'Environmental Sound Classification Using Audio Spectrogram Transformer (AST)',
    tagline: 'Fine-tuned Audio Spectrogram Transformer classifying 50 sound classes on ESC-50',
    description:
      'Developed a deep learning-based audio classification system using a fine-tuned Audio Spectrogram Transformer (AST) to classify environmental sounds into 50 categories from the ESC-50 dataset. Implemented Librosa audio preprocessing, GPU-accelerated mixed-precision fine-tuning with PyTorch and Hugging Face Transformers, and custom audio prediction with top-5 probabilities.',
    problem:
      'Environmental sound recognition spans diverse acoustic signatures across short recordings, requiring spectral representation learning and standardized 16 kHz preprocessing to generalize across 50 distinct categories.',
    solution:
      'Built a Librosa preprocessing pipeline (16 kHz resampling, mono conversion, padding/truncation) and fine-tuned an Audio Spectrogram Transformer with PyTorch and Hugging Face Transformers using mixed-precision GPU training, early stopping, confusion matrix evaluation, and top-5 inference.',
    metrics: [
      { label: 'Test Accuracy', value: '93.50%' },
      { label: 'Macro-F1', value: '0.9325' },
      { label: 'ESC-50 Classes', value: '50' }
    ],
    tags: ['Python', 'PyTorch', 'Hugging Face', 'AST', 'Librosa', 'Scikit-learn', 'Matplotlib'],
    visualType: 'audio',
    image: '/project_img/sound-classification-ast.jpg',
    githubUrl: 'https://github.com/Varshh-hub/DL-END-TO-END'
  },
  {
    number: '04',
    type: 'DEEP LEARNING & HEALTHCARE',
    title: 'ECG Heartbeat Classification – CardioSignal',
    tagline: '1D CNN arrhythmia classifier on the MIT-BIH database with record-wise evaluation',
    description:
      'Developed a 1D CNN-based deep learning model to classify ECG heartbeats as normal or abnormal using the MIT-BIH Arrhythmia Database. Implemented ECG signal preprocessing, beat segmentation, record-wise train-validation-test splitting, class imbalance handling, and threshold optimization on held-out recordings.',
    problem:
      'Automated ECG heartbeat screening must address severe class imbalance between normal and abnormal beats while preventing data leakage across patient recordings during model evaluation.',
    solution:
      'Engineered a WFDB-based ECG signal preprocessing and beat segmentation pipeline with record-wise train-validation-test splitting, class imbalance handling, a PyTorch 1D Convolutional Neural Network, and threshold optimization on held-out recordings.',
    metrics: [
      { label: 'ROC-AUC', value: '0.883' },
      { label: 'Architecture', value: '1D CNN' },
      { label: 'Dataset', value: 'MIT-BIH' }
    ],
    tags: ['Python', 'PyTorch', '1D CNN', 'WFDB', 'Scikit-learn', 'NumPy', 'Pandas'],
    visualType: 'ecg',
    image: '/project_img/ecg-cardiosignal.jpg',
    githubUrl: 'https://github.com/Varshh-hub/DL-END-TO-END'
  },
  {
    number: '05',
    type: 'MACHINE LEARNING & GENAI',
    title: 'Intelligent Resume–Job Matching & Skill Analysis System (ResuMatch AI)',
    tagline: '204K-pair ML matching engine with Random Forest & Gemini AI career insights',
    description:
      'Developed an end-to-end machine learning system to evaluate resume–job compatibility using 13,200 resumes and 3,400 job postings across 204,000 resume–job pairs. Engineered skill overlap, skill match ratio, seniority match, and industry match features, compared five classifiers (achieving 97.59% test accuracy with Random Forest), and integrated a Gemini API assistant.',
    problem:
      'Evaluating resume–job fit manually is subjective and time-consuming, and conventional keyword matching fails to explain skill gaps or provide actionable resume and interview guidance.',
    solution:
      'Created 204,000 resume–job pairs with engineered matching features, compared five Scikit-learn classification models using StandardScaler and SelectKBest, served the 97.59%-accurate Random Forest model via Flask, and integrated Google Gemini API to explain results, identify skill gaps, recommend resume improvements, and generate interview questions.',
    metrics: [
      { label: 'Test Accuracy', value: '97.59%' },
      { label: 'Training Pairs', value: '204,000' },
      { label: 'Models Tested', value: '5' }
    ],
    tags: ['Python', 'Scikit-learn', 'Random Forest', 'Flask', 'Gemini API', 'Pandas', 'Joblib'],
    visualType: 'ml',
    image: '/project_img/resumatch-ai.jpg',
    githubUrl: 'https://github.com/Varshh-hub/ML-END-TO-END'
  }
]

const credentials = [
  {
    id: '01',
    title: 'Data Science Job Simulation',
    issuer: 'BCG X & Forage',
    status: 'Completed',
    date: 'Sep 2026',
    badge: 'Job Simulation',
    image: '/certs/bcgx-data-science.jpg',
    verificationId: '6aa927771d99b2f9dddea31a',
    iconType: 'datascience',
    summary: 'Practical industry simulation involving business problem framing, exploratory data analysis, data cleaning, feature engineering, and predictive modeling.',
    skills: ['Business Understanding', 'Data Cleaning & EDA', 'Feature Engineering', 'Modeling & Evaluation']
  },
  {
    id: '02',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte & Forage',
    status: 'Completed',
    date: 'Oct 2026',
    badge: 'Job Simulation',
    image: '/certs/deloitte-data-analytics.jpg',
    verificationId: '6ac283c5934c474e62eaf28a',
    iconType: 'analytics',
    summary: 'Practical enterprise tasks covering forensic technology, data analysis, hypothesis validation, and translating raw data into business intelligence.',
    skills: ['Data Analytics', 'Forensic Tech', 'Business Insights', 'Actionable Reporting']
  },
  {
    id: '03',
    title: 'Prompt Engineering Skills for Developers',
    issuer: 'LinkedIn Learning',
    status: 'Completed',
    date: 'Jun 2026',
    badge: 'Learning Path',
    image: '/certs/linkedin-prompt-engineering.jpg',
    verificationId: 'a8e0c2bae94f3d214e07510c7bf73ea886269aabc75cc8d40d7f632ec4697ad2',
    iconType: 'prompt',
    summary: 'Comprehensive 9h 54m curriculum covering prompt engineering patterns, generative AI architectures, NLP foundations, and LLM application development.',
    skills: ['Prompt Engineering', 'Generative AI', 'NLP', 'LLM Architectures']
  },
  {
    id: '04',
    title: 'Fundamentals to Become a ML Engineer',
    issuer: 'LinkedIn Learning',
    status: 'Completed',
    date: 'Nov 2024',
    badge: 'Learning Path',
    image: '/certs/linkedin-ml-engineer.jpg',
    verificationId: 'ae6522b0ff0c949e77a80ee963520d49c34ab6a41364be31e4193d2a31ab0310',
    iconType: 'ml',
    summary: 'Foundational 10h 22m learning path on machine learning algorithms, model training workflows, data pipelines, and deployment practices.',
    skills: ['Machine Learning', 'Pipelines', 'Algorithm Design', 'Model Evaluation']
  }
]

export default function Page() {
  const [isDark, setIsDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [openSkillGroup, setOpenSkillGroup] = useState<number | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [selectedCert, setSelectedCert] = useState<(typeof credentials)[0] | null>(null)
  const [resumeModalOpen, setResumeModalOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [formSent, setFormSent] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loaderFade, setLoaderFade] = useState(false)

  // Hide scrollbar and prevent background scrolling while any dialog modal is open
  useEffect(() => {
    const isModalOpen = Boolean(selectedCert || selectedProject || resumeModalOpen)
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
      if (typeof window !== 'undefined' && (window as any).lenis) {
        ;(window as any).lenis.stop()
      }
    } else {
      document.body.style.overflow = ''
      if (typeof window !== 'undefined' && (window as any).lenis) {
        ;(window as any).lenis.start()
      }
    }

    return () => {
      document.body.style.overflow = ''
      if (typeof window !== 'undefined' && (window as any).lenis) {
        ;(window as any).lenis.start()
      }
    }
  }, [selectedCert, selectedProject, resumeModalOpen])

  // Kinetic Page Preloader Lifecycle (matching Khushi timing)
  useEffect(() => {
    let minTimeDone = false
    let pageDone = false

    const checkComplete = () => {
      if (minTimeDone && pageDone) {
        setLoaderFade(true)
        setTimeout(() => setLoading(false), 550)
      }
    }

    let isFirstVisit = true
    try {
      if (typeof window !== 'undefined' && sessionStorage.getItem('varsha_loaded')) {
        isFirstVisit = false
      } else if (typeof window !== 'undefined') {
        sessionStorage.setItem('varsha_loaded', '1')
      }
    } catch {
      isFirstVisit = true
    }

    const minDuration = isFirstVisit ? 2000 : 1400

    const timer = setTimeout(() => {
      minTimeDone = true
      checkComplete()
    }, minDuration)

    if (typeof document !== 'undefined' && document.readyState === 'complete') {
      pageDone = true
      checkComplete()
    } else if (typeof window !== 'undefined') {
      const handleLoad = () => {
        pageDone = true
        checkComplete()
      }
      window.addEventListener('load', handleLoad)
      return () => {
        clearTimeout(timer)
        window.removeEventListener('load', handleLoad)
      }
    }

    return () => clearTimeout(timer)
  }, [])

  // Sync React state with the class applied synchronously before paint by <head> script
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setIsDark(newTheme === 'dark')
    try {
      localStorage.setItem('portfolio-theme', newTheme)
      localStorage.setItem('theme', newTheme)
      document.documentElement.style.colorScheme = newTheme
    } catch {}
  }

  const toggleTheme = () => {
    handleThemeChange(isDark ? 'light' : 'dark')
  }

  // Active section scroll spy (RAF throttled & layout-friendly)
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'education', 'projects', 'certificates', 'contact']
    let ticking = false

    const handleScroll = () => {
      if (ticking) return
      ticking = true

      window.requestAnimationFrame(() => {
        ticking = false
        const scrollY = window.scrollY + 140
        const isNearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 160

        if (isNearBottom) {
          setActiveSection((prev) => (prev !== 'contact' ? 'contact' : prev))
          return
        }

        for (const sectionId of sections) {
          const el = document.getElementById(sectionId)
          if (el) {
            const top = el.offsetTop
            const height = el.offsetHeight
            if (scrollY >= top && scrollY < top + height) {
              setActiveSection((prev) => (prev !== sectionId ? sectionId : prev))
              break
            }
          }
        }
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Clean URL hash on load so # roots never appear in the address bar
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const targetId = window.location.hash.replace('#', '')
      const el = document.getElementById(targetId)
      if (el) {
        setTimeout(() => {
          if ((window as any).lenis) {
            ;(window as any).lenis.scrollTo(el, { duration: 1.2, offset: 0 })
          } else {
            el.scrollIntoView({ behavior: 'smooth' })
          }
        }, 150)
      }
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [])

  // Bidirectional Scroll Reveal Animation from Khushi
  useEffect(() => {
    const selector = '.scroll-reveal, .scroll-reveal-card'

    const revealIfInView = (el: Element) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
        el.classList.add('revealed')
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // If the element or any child currently has focus (e.g. typing in form input), never remove revealed
          const hasFocus =
            typeof document !== 'undefined' &&
            document.activeElement &&
            entry.target.contains(document.activeElement)

          if (entry.isIntersecting || hasFocus) {
            entry.target.classList.add('revealed')
          } else {
            entry.target.classList.remove('revealed')
          }
        })
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    )

    const observeAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        observer.observe(el)
        revealIfInView(el)
      })
    }

    observeAll()

    // Re-observe dynamically mounted or HMR-updated elements so new cards never stay hidden
    const mutationObserver = new MutationObserver(() => {
      observeAll()
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [projects.length])

  // Close mobile menu on Escape key or resize to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Smooth scroll helper without modifying browser URL hash (using Lenis when available)
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (target) {
      if (typeof window !== 'undefined' && (window as any).lenis) {
        ;(window as any).lenis.scrollTo(target, { duration: 1.2, offset: 0 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }

  // Copy email helper with fallback and multi-email support
  const handleCopyEmail = (email: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(email)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = email
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
      }
      setCopiedEmail(email)
      setTimeout(() => setCopiedEmail(null), 2200)
    } catch {
      setCopiedEmail(email)
      setTimeout(() => setCopiedEmail(null), 2200)
    }
  }

  // Resume download state & feedback handler
  const [downloadingResumeSource, setDownloadingResumeSource] = useState<'nav' | 'hero' | 'mobile' | 'modal' | null>(null)
  const handleResumeDownload = async (source: 'nav' | 'hero' | 'mobile' | 'modal', e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    if (downloadingResumeSource) return

    setDownloadingResumeSource(source)

    try {
      const response = await fetch('/varsha_Resume.pdf')
      if (!response.ok) throw new Error('Download failed')
      const blob = await response.blob()

      // Realistic smooth pause so the spinner loader is clearly visible
      await new Promise((resolve) => setTimeout(resolve, 800))

      const blobUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = 'varsha_Resume.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(blobUrl)
    } catch {
      // Direct fallback if fetch or blob fails
      const link = document.createElement('a')
      link.href = '/varsha_Resume.pdf'
      link.download = 'varsha_Resume.pdf'
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } finally {
      setDownloadingResumeSource(null)
    }
  }

  const [formError, setFormError] = useState('')
  const [formSubmitting, setFormSubmitting] = useState(false)

  // Handle contact form submit (submits via Resend API route)
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormError('Please fill in all fields before sending.')
      return
    }

    setFormError('')
    setFormSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      })

      const data = await res.json()

      if (!res.ok) {
        setFormError(data.error || 'Failed to send your message. Please try again.')
        return
      }

      setFormSent(true)
      // Trigger Magic UI celebratory confetti
      confetti({
        particleCount: 90,
        spread: 100,
        origin: { y: 0.6 },
      })
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 60,
          origin: { x: 0.1, y: 0.7 },
        })
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 60,
          origin: { x: 0.9, y: 0.7 },
        })
      }, 250)
    } catch {
      setFormError('Network error. Please check your connection and try again.')
    } finally {
      setFormSubmitting(false)
    }
  }

  const handleResetForm = () => {
    setFormState({
      name: '',
      email: '',
      message: ''
    })
    setFormError('')
    setFormSent(false)
  }

    
  return (
    <div className="relative min-h-screen text-[var(--text-primary)] w-full max-w-full overflow-x-clip">
      {/* Signature Kinetic Neon Line Loader */}
      {loading && <PageLoader fadeOut={loaderFade} />}
      {/* Soft Backdrop Overlay (Click anywhere outside to smoothly close menu) */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/25 dark:bg-black/40 backdrop-blur-xs transition-opacity duration-300 ease-out ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* --- FLOATING LIQUID DUAL-LAYER CAPSULE NAVBAR (Matching Antigravity Input Bar Style) --- */}
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-4 md:px-8 pointer-events-none">
        <div className="max-w-4xl mx-auto">
          {/* Outer Capsule Shell (Back side border layer, tight gap, no blur) */}
          <div className="p-0.5 sm:p-1 rounded-full bg-white/30 dark:bg-slate-900/30 border border-white/80 dark:border-white/15 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.1)] dark:shadow-[0_12px_36px_-6px_rgba(0,0,0,0.4)] transition-all duration-300 pointer-events-auto">
            {/* Inner Floating Capsule (Matching exact transparent styling of outer layer) */}
            <div className={`flex items-center justify-between p-1.5 pl-3 pr-1.5 sm:p-2 sm:pl-4 sm:pr-2 rounded-full ${menuOpen ? 'bg-white/40 dark:bg-slate-900/40' : 'bg-white/30 dark:bg-slate-900/30'} backdrop-blur-xl border border-white/80 dark:border-white/15 shadow-xs transition-all duration-300`}>
            {/* Logo / Brand (Matching Exact Reference Style in Theme Blue) */}
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, 'home')}
              className="flex items-center gap-2 sm:gap-2.5 shrink-0 select-none cursor-pointer"
              aria-label="Varsha Portfolio Home"
            >
              {/* Circular Badge with White Script Initial */}
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-[#0284c7] to-[#0ea5e9] text-white flex items-center justify-center shadow-[0_2px_8px_rgba(2,132,199,0.25)] shrink-0">
                <span className="font-script text-base sm:text-lg font-bold leading-none -translate-y-px">
                  V
                </span>
              </div>
              {/* Script Brand Name with Theme Blue Dot */}
              <span className="font-script text-xl sm:text-2xl font-bold tracking-normal text-[var(--text-primary)]">
                Varsha<span className="text-[var(--accent-cyan)]">.</span>
              </span>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {[
                { id: 'about', label: 'About' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'projects', label: 'Projects' },
                { id: 'certificates', label: 'Certifications' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)] transition-all duration-200 cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Action Tools & Theme Toggle */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* Resume button */}
              <button
                type="button"
                onClick={(e) => handleResumeDownload('nav', e)}
                disabled={Boolean(downloadingResumeSource)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-[var(--bg-pill)] text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-all cursor-pointer disabled:cursor-wait disabled:opacity-85"
                aria-label="Download varsha_Resume.pdf"
              >
                {downloadingResumeSource === 'nav' ? (
                  <Loader2 size={13} className="animate-spin text-[var(--accent-cyan)]" />
                ) : (
                  <Download size={13} />
                )}
                <span>Resume</span>
              </button>

              {/* Animated Theme Toggler */}
              <AnimatedThemeToggler
                theme={isDark ? 'dark' : 'light'}
                onThemeChange={handleThemeChange}
                duration={450}
                variant="circle"
                className="p-1.5 sm:p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)] border border-transparent hover:border-[var(--border-subtle)] transition-all cursor-pointer inline-flex items-center justify-center"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              />

              {/* Let's Talk CTA (Desktop/Tablet) */}
              <div className="hidden sm:block">
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className="liquid-button-primary group !py-1.5 !px-3 !text-xs !gap-1 cursor-pointer"
                >
                  <span>Connect</span>
                  <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Mobile/Tablet Hamburger with Custom Icon & Smooth Rotation */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden relative w-9 h-9 p-1 rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-pill)] active:scale-95 transition-transform cursor-pointer flex items-center justify-center overflow-hidden"
                aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              >
                <span
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-300 transform ${
                    menuOpen ? 'rotate-90 scale-100 opacity-100' : 'rotate-0 scale-50 opacity-0 pointer-events-none'
                  }`}
                >
                  <X size={20} />
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-300 transform ${
                    menuOpen ? '-rotate-90 scale-50 opacity-0 pointer-events-none' : 'rotate-0 scale-100 opacity-100'
                  }`}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    style={{ width: '24px', height: '24px', display: 'block' }}
                  >
                    <line x1="3" y1="7" x2="10" y2="7" />
                    <line x1="3" y1="12" x2="14" y2="12" />
                    <line x1="3" y1="17" x2="18" y2="17" />
                    <path d="M18.5 4.5c-.7 0-1.3.3-1.8.8-.5-.5-1.1-.8-1.8-.8-1.3 0-2.2.9-2.2 2.2 0 1.3 1.3 2.5 2.2 3.1l1.8 1.8 1.8-1.8c.9-.6 2.2-1.8 2.2-3.1 0-1.3-.9-2.2-2.2-2.2z" fill="currentColor" stroke="none" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
          </div>
        </div>

        {/* Mobile/Tablet Dropdown Menu with Smooth Accordion & Ripple Transitions */}
        <div
          className={`lg:hidden max-w-4xl mx-auto mobile-nav-wrapper ${
            menuOpen ? 'is-open' : ''
          }`}
        >
          <div className="mobile-nav-content pt-2">
            <div className="mobile-nav-card p-0.5 sm:p-1 rounded-3xl bg-white/30 dark:bg-slate-900/30 border border-white/80 dark:border-white/15 shadow-[0_20px_50px_-10px_rgba(2,132,199,0.18),0_10px_30px_-5px_rgba(0,0,0,0.2)]">
              <div className="p-4 sm:p-5 rounded-[22px] bg-white/30 dark:bg-slate-900/30 backdrop-blur-xl border border-white/80 dark:border-white/15">
                <div className="flex flex-col gap-1">
                {[
                  { id: 'home', label: 'Home', num: '01' },
                  { id: 'about', label: 'About', num: '02' },
                  { id: 'skills', label: 'Skills', num: '03' },
                  { id: 'education', label: 'Education', num: '04' },
                  { id: 'projects', label: 'Projects', num: '05' },
                  { id: 'certificates', label: 'Certifications', num: '06' },
                  { id: 'contact', label: 'Contact', num: '07' }
                ].map((link, index) => {
                  const isActive = activeSection === link.id
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        scrollToSection(e, link.id)
                        setMenuOpen(false)
                      }}
                      style={{
                        transitionDelay: menuOpen ? `${index * 28 + 40}ms` : '0ms'
                      }}
                      className={`mobile-nav-item flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[var(--accent-cyan)]/15 to-transparent text-[var(--accent-cyan)] font-bold pl-4'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-mono ${isActive ? 'text-[var(--accent-cyan)] font-bold' : 'text-[var(--text-subtle)]'}`}>
                          {link.num}
                        </span>
                        <span>{link.label}</span>
                      </div>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)]" />
                      )}
                    </a>
                  )
                })}

                {/* Mobile Connect CTA */}
                <div 
                  className="mobile-nav-item pt-2"
                  style={{
                    transitionDelay: menuOpen ? `${7 * 28 + 40}ms` : '0ms'
                  }}
                >
                  <a
                    href="#contact"
                    onClick={(e) => {
                      scrollToSection(e, 'contact')
                      setMenuOpen(false)
                    }}
                    className="liquid-button-primary group w-full !py-2.5 !text-xs !justify-center cursor-pointer shadow-xs"
                  >
                    <span>Connect With Me</span>
                    <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Bottom Row with Resume & Socials */}
                <div 
                  className="mobile-nav-item pt-3 mt-1 border-t border-[var(--border-subtle)] flex items-center justify-between"
                  style={{
                    transitionDelay: menuOpen ? `${8 * 28 + 40}ms` : '0ms'
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      handleResumeDownload('mobile', e)
                      setTimeout(() => {
                        setMenuOpen(false)
                      }, 1000)
                    }}
                    disabled={Boolean(downloadingResumeSource)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors cursor-pointer px-2 py-1 rounded-lg hover:bg-[var(--bg-pill)] disabled:cursor-wait disabled:opacity-85"
                    aria-label="Download varsha_Resume.pdf"
                  >
                    {downloadingResumeSource === 'mobile' ? (
                      <Loader2 size={14} className="animate-spin text-[var(--accent-cyan)]" />
                    ) : (
                      <Download size={14} />
                    )}
                    <span>Download Resume</span>
                  </button>
                  <div className="flex items-center gap-1">
                    <a
                      href="https://github.com/varshh-hub"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-full hover:bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      aria-label="GitHub"
                    >
                      <GithubIcon size={16} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/varsha-a-4038ab290/"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-full hover:bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      aria-label="LinkedIn"
                    >
                      <LinkedinIcon size={16} />
                    </a>
                    <a
                      href="https://www.youtube.com/@heyavarshhhh"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-full hover:bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      aria-label="YouTube"
                    >
                      <YoutubeIcon size={16} />
                    </a>
                    <a
                      href="mailto:varshhhh6@gmail.com"
                      className="p-1.5 rounded-full hover:bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      aria-label="Email"
                    >
                      <Mail size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION (Natural height, no window fitting) --- */}
      <section id="home" className="relative z-10 w-full pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 px-4 md:px-8 xl:px-12 flex items-center justify-center overflow-hidden">
        {/* --- BLUE & CYAN HERO BACKGROUND DECORATIONS --- */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
          {/* Top-Left Organic Wave (Multi-Layered, exact Khushi shape) */}
          <svg className="hero-wave wave-tl" viewBox="0 0 700 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0 C 260 0, 420 90, 470 210 C 510 310, 410 400, 270 430 C 140 460, 50 480, 0 500 Z" fill="url(#wave-tl-grad2)" opacity="0.5" />
            <path d="M0 0 C 200 0, 330 60, 380 160 C 430 250, 340 330, 210 365 C 100 395, 30 420, 0 440 Z" fill="url(#wave-tl-grad1)" opacity="0.77" />
            <defs>
              <linearGradient id="wave-tl-grad1" x1="0" y1="0" x2="380" y2="365" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7dd3fc" />
                <stop offset="0.55" stopColor="#bae6fd" />
                <stop offset="1" stopColor="#e0f2fe" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="wave-tl-grad2" x1="0" y1="0" x2="470" y2="430" gradientUnits="userSpaceOnUse">
                <stop stopColor="#bae6fd" stopOpacity="0.75" />
                <stop offset="1" stopColor="#e0f2fe" stopOpacity="0.2" />
              </linearGradient>
              {/* Dark Mode Gradients */}
              <linearGradient id="wave-tl-grad1-dark" x1="0" y1="0" x2="380" y2="365" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0284c7" stopOpacity="0.45" />
                <stop offset="0.55" stopColor="#0369a1" stopOpacity="0.3" />
                <stop offset="1" stopColor="#082f49" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="wave-tl-grad2-dark" x1="0" y1="0" x2="470" y2="430" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0369a1" stopOpacity="0.35" />
                <stop offset="1" stopColor="#0f172a" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>

          {/* Top-Left Dot Grid (5 cols x 4 rows, exact Khushi positioning) */}
          <svg className="hero-dot-grid dot-grid-tl" viewBox="0 0 100 80" width="100" height="80" fill="none">
            {[0, 1, 2, 3, 4].map((col) =>
              [0, 1, 2, 3].map((row) => (
                <circle key={`tl-${col}-${row}`} cx={10 + col * 20} cy={10 + row * 20} r="3" fill="#0284C7" opacity="0.38" />
              ))
            )}
          </svg>

          {/* Bottom-Right Organic Wave (Multi-Layered, exact Khushi shape) */}
          <svg className="hero-wave wave-br" viewBox="0 0 700 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M700 500 C 440 500, 280 410, 230 290 C 190 190, 290 100, 430 70 C 560 40, 650 20, 700 0 Z" fill="url(#wave-br-grad2)" opacity="0.5" />
            <path d="M700 500 C 500 500, 370 440, 320 340 C 270 250, 360 170, 490 135 C 600 105, 670 80, 700 60 Z" fill="url(#wave-br-grad1)" opacity="0.77" />
            <defs>
              <linearGradient id="wave-br-grad1" x1="700" y1="500" x2="320" y2="135" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7dd3fc" />
                <stop offset="0.55" stopColor="#bae6fd" />
                <stop offset="1" stopColor="#e0f2fe" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="wave-br-grad2" x1="700" y1="500" x2="230" y2="70" gradientUnits="userSpaceOnUse">
                <stop stopColor="#bae6fd" stopOpacity="0.75" />
                <stop offset="1" stopColor="#e0f2fe" stopOpacity="0.2" />
              </linearGradient>
              {/* Dark Mode Gradients */}
              <linearGradient id="wave-br-grad1-dark" x1="700" y1="500" x2="320" y2="135" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0284c7" stopOpacity="0.45" />
                <stop offset="0.55" stopColor="#0369a1" stopOpacity="0.3" />
                <stop offset="1" stopColor="#082f49" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="wave-br-grad2-dark" x1="700" y1="500" x2="230" y2="70" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0369a1" stopOpacity="0.35" />
                <stop offset="1" stopColor="#0f172a" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>

          {/* Bottom-Right Dot Grid (5 cols x 4 rows, exact Khushi positioning) */}
          <svg className="hero-dot-grid dot-grid-br" viewBox="0 0 100 80" width="100" height="80" fill="none">
            {[0, 1, 2, 3, 4].map((col) =>
              [0, 1, 2, 3].map((row) => (
                <circle key={`br-${col}-${row}`} cx={10 + col * 20} cy={10 + row * 20} r="3" fill="#0284C7" opacity="0.38" />
              ))
            )}
          </svg>

          {/* Top-Right Corner Small Boxes Grid */}
          <div className="hero-tech-grid" aria-hidden="true" />





          {/* 6. Scattered Sparkle Stars (✦) */}
          <div className="absolute top-20 sm:top-24 left-1/4 opacity-80 hidden sm:block">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#0284C7">
              <path d="M12 0 C12 6.6 6.6 12 0 12 C6.6 12 12 17.4 12 24 C12 17.4 17.4 12 24 12 C17.4 12 12 6.6 12 0 Z" />
            </svg>
          </div>
          <div className="absolute bottom-28 left-10 opacity-80 hidden sm:block">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M12 0 C12 6.6 6.6 12 0 12 C6.6 12 12 17.4 12 24 C12 17.4 17.4 12 24 12 C17.4 12 12 6.6 12 0 Z" />
            </svg>
          </div>
          <div className="absolute top-1/3 right-12 opacity-80 hidden sm:block">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M12 0 C12 6.6 6.6 12 0 12 C6.6 12 12 17.4 12 24 C12 17.4 17.4 12 24 12 C17.4 12 12 6.6 12 0 Z" />
            </svg>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center relative z-10 w-full">
          {/* Hero Left Content */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start">
            {/* Main Headline */}
            <h1 className="text-[28px] xs:text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] xl:text-[3.65rem] font-extrabold tracking-tight leading-[1.18] sm:leading-[1.12] mb-3 sm:mb-3.5">
              Turning raw data<br />
              into{' '}
              <em className="font-display italic font-normal liquid-gradient-text">
                meaningful
              </em>
              <br />
              <em className="font-display italic font-normal liquid-gradient-text">
                intelligence
              </em><span className="fullstop-round" aria-hidden="true" />
            </h1>

            {/* Subheading / Lede */}
            <p className="text-sm sm:text-base lg:text-[16.5px] text-[var(--text-muted)] max-w-xl leading-relaxed mb-3 sm:mb-4">
              Hello, I&apos;m <strong className="text-[var(--text-primary)] font-bold">Varsha A</strong>.
              A 2026 AI &amp; ML Graduate and University Rank 3 holder passionate about end-to-end data
              cleaning pipelines, exploratory modeling, computer vision, and building practical GenAI applications.
            </p>

            {/* Focus Area Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-5">
              {['Data Science', 'Machine Learning', 'Generative AI', 'Computer Vision'].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase bg-transparent border border-[var(--accent-cyan)]/40 text-[var(--accent-cyan)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Academic & Project Highlight Badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-md sm:max-w-lg mb-4 sm:mb-5">
              <div className="p-2 sm:p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-glass)] backdrop-blur-md shadow-xs hover:border-[var(--accent-cyan)] transition-all">
                <div className="text-sm sm:text-xl lg:text-2xl font-black text-[var(--accent-cyan)]">Rank #03</div>
                <div className="text-[10px] sm:text-xs font-semibold text-[var(--text-muted)] leading-tight mt-0.5 sm:mt-1">
                  Bharathiar Univ
                </div>
              </div>
              <div className="p-2 sm:p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-glass)] backdrop-blur-md shadow-xs hover:border-[var(--accent-cyan)] transition-all">
                <div className="text-sm sm:text-xl lg:text-2xl font-black text-[var(--accent-cyan)]">8.92</div>
                <div className="text-[10px] sm:text-xs font-semibold text-[var(--text-muted)] leading-tight mt-0.5 sm:mt-1">
                  Cumulative CGPA
                </div>
              </div>
              <div className="p-2 sm:p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-glass)] backdrop-blur-md shadow-xs hover:border-[var(--accent-cyan)] transition-all">
                <div className="text-sm sm:text-xl lg:text-2xl font-black text-emerald-500">10+</div>
                <div className="text-[10px] sm:text-xs font-semibold text-[var(--text-muted)] leading-tight mt-0.5 sm:mt-1">
                  Applied ML Projects
                </div>
              </div>
            </div>

            {/* Action Buttons & Social Icons in a Single Clean Line */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full">
              {/* Exact Blooming Flowers Button with Square Border */}
              <div className="flower-btn-container flex items-center justify-center">
                <a
                  href="#projects"
                  onClick={(e) => scrollToSection(e, 'projects')}
                  className="btn"
                  aria-label="View my work"
                >
                  <div className="wrapper">
                    <p className="text">View my work</p>
                    <div className="flower flower1">
                      <div className="petal one" />
                      <div className="petal two" />
                      <div className="petal three" />
                      <div className="petal four" />
                    </div>
                    <div className="flower flower2">
                      <div className="petal one" />
                      <div className="petal two" />
                      <div className="petal three" />
                      <div className="petal four" />
                    </div>
                    <div className="flower flower3">
                      <div className="petal one" />
                      <div className="petal two" />
                      <div className="petal three" />
                      <div className="petal four" />
                    </div>
                    <div className="flower flower4">
                      <div className="petal one" />
                      <div className="petal two" />
                      <div className="petal three" />
                      <div className="petal four" />
                    </div>
                    <div className="flower flower5">
                      <div className="petal one" />
                      <div className="petal two" />
                      <div className="petal three" />
                      <div className="petal four" />
                    </div>
                    <div className="flower flower6">
                      <div className="petal one" />
                      <div className="petal two" />
                      <div className="petal three" />
                      <div className="petal four" />
                    </div>
                  </div>
                </a>
              </div>

              {/* Resume Icon Button with Tooltip matching other Socials */}
              <div className="relative group/tip flex items-center justify-center">
                <button
                  type="button"
                  onClick={(e) => handleResumeDownload('hero', e)}
                  disabled={Boolean(downloadingResumeSource)}
                  aria-label="Download Resume"
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all shadow-none cursor-pointer disabled:cursor-wait ${
                    downloadingResumeSource === 'hero' ? 'border-[var(--accent-cyan)] text-[var(--accent-cyan)]' : ''
                  }`}
                >
                  {downloadingResumeSource === 'hero' ? (
                    <Loader2 size={16} className="animate-spin text-[var(--accent-cyan)]" />
                  ) : (
                    <Download size={16} />
                  )}
                </button>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                  <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                    Resume
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                  </div>
                </div>
              </div>

              {/* Icon-Only Social Buttons Beside Download Resume with Custom Arrow Tooltips */}
              <div className="relative group/tip flex items-center justify-center">
                <a
                  href="https://github.com/varshh-hub"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none"
                >
                  <GithubIcon size={16} />
                </a>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                  <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                    GitHub
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                  </div>
                </div>
              </div>

              <div className="relative group/tip flex items-center justify-center">
                <a
                  href="https://www.linkedin.com/in/varsha-a-4038ab290/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none"
                >
                  <LinkedinIcon size={16} />
                </a>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                  <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                    LinkedIn
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                  </div>
                </div>
              </div>

              {/* YouTube Channel */}
              <div className="relative group/tip flex items-center justify-center">
                <a
                  href="https://www.youtube.com/@heyavarshhhh"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Varsha - YouTube"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none"
                >
                  <YoutubeIcon size={16} />
                </a>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                  <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                    YouTube
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="relative group/tip flex items-center justify-center">
                <a
                  href="mailto:varshhhh6@gmail.com"
                  aria-label="Send Email"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none cursor-pointer"
                >
                  <Mail size={16} />
                </a>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                  <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                    Email
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Visual: Developer Portrait with Hand-Drawn Tech Doodles */}
          <div className="order-1 lg:order-2 lg:col-span-5 relative w-full flex items-center justify-center">
            {/* Portrait Frame Container (Sleek, slim white border so image takes prominence) */}
            <div className="relative w-full max-w-[270px] sm:max-w-[340px] lg:max-w-[420px] xl:max-w-[440px] aspect-[4/5] rounded-[24px] sm:rounded-[32px] p-1.5 bg-white border border-white shadow-[0_20px_45px_-10px_rgba(2,132,199,0.22),0_8px_20px_-4px_rgba(0,0,0,0.04)] overflow-visible group">
              {/* Royal Crown Accent (Line-Drawing Animation) from Khushi */}
              <div 
                className="hero-crown" 
                aria-hidden="true"
              >
                <svg 
                  viewBox="0 0 70 54" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}
                >
                  <defs>
                    <linearGradient id="crown-line-grad" x1="5" y1="5" x2="65" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="45%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#0284c7" />
                    </linearGradient>
                  </defs>

                  {/* Main Crown Outer Contour (Animated Line Drawing) */}
                  <path
                    className="crown-line-main"
                    d="M 11 44 L 12 38 L 8 19 L 22 28 L 35 8 L 48 28 L 62 19 L 58 38 L 59 44 C 45 48.5, 25 48.5, 11 44 Z"
                    stroke="url(#crown-line-grad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />

                  {/* Headband Arch Line */}
                  <path
                    className="crown-line-sub"
                    d="M 12 38 C 25 42, 45 42, 58 38"
                    stroke="url(#crown-line-grad)"
                    strokeWidth="2.0"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
              {/* Hand-Drawn Code Brackets (</>) - Floating free to the right, clear of the card */}
              <div className="absolute top-1/3 -right-16 sm:-right-20 lg:-right-24 z-10 pointer-events-none select-none opacity-90 hidden sm:block">
                <svg
                  width="64"
                  height="46"
                  viewBox="0 0 70 50"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transform rotate-6"
                >
                  <path
                    d="M20 12 L8 25 L20 38"
                    stroke="#38BDF8"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M32 40 L42 10"
                    stroke="#38BDF8"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M50 12 L62 25 L50 38"
                    stroke="#38BDF8"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              {/* Inner Image Wrapper */}
              <div className="relative w-full h-full rounded-[20px] sm:rounded-[26px] overflow-hidden bg-sky-50/50">
                <img
                  src="/developer.avif"
                  alt="Varsha - AI & Data Science Developer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Floating Badge Top-Right (Computer Vision - Hidden on mobile, visible on sm+) */}
              <div className="hidden sm:flex absolute top-3 sm:top-6 -right-2 sm:-right-5 px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md shadow-[0_12px_28px_-4px_rgba(2,132,199,0.26)] border border-sky-100 items-center gap-2 sm:gap-2.5 z-20">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-sky-100/80 text-sky-600 flex items-center justify-center font-bold">
                  <Eye size={14} className="text-[#0284C7] sm:w-4 sm:h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] sm:text-[13px] font-extrabold text-slate-800 leading-tight">Computer Vision</span>
                  <span className="text-[9px] sm:text-[11px] font-semibold text-sky-600 leading-tight">OpenCV &bull; PyTorch</span>
                </div>
              </div>

              {/* Floating Badge Bottom-Left (AI/ML Engineer - Hidden on mobile, visible on sm+) */}
              <div className="hidden sm:flex absolute bottom-3 sm:bottom-6 -left-2 sm:-left-5 px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md shadow-[0_12px_28px_-4px_rgba(2,132,199,0.26)] border border-sky-100 items-center gap-2 sm:gap-2.5 z-20">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-sky-100/80 text-sky-600 flex items-center justify-center font-bold">
                  <Brain size={14} className="text-[#0284C7] sm:w-4 sm:h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] sm:text-[13px] font-extrabold text-slate-800 leading-tight">AI/ML Engineer</span>
                  <span className="text-[9px] sm:text-[11px] font-semibold text-sky-600 leading-tight">GenAI &bull; Models</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider variant="to-surface" direction="left" speed={11} phaseOffset={0} />

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="relative z-10 pt-12 pb-20 md:pt-16 md:pb-28 px-4 md:px-8 bg-[var(--bg-section-surface)]">
        {/* Kinetic Scroll Text Train */}
        <div className="mb-14 md:mb-20 -mx-4 md:-mx-8">
          <ScrollTextTrain
            items={[
              'ABOUT ME',
              'BIOGRAPHY',
              'DATA SCIENCE',
              'MACHINE LEARNING',
              'AI & GENAI',
              'WHO I AM',
              'CURIOUS MIND',
            ]}
            direction="left"
            speed={28}
            scrollMultiplier={0.4}
            badgeLabel="VARSHA A."
          />
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Header */}
            <div className="lg:col-span-5 scroll-reveal">
              <p className="text-xs tracking-[0.2em] font-extrabold text-[var(--accent-cyan)] uppercase mb-3">
                BIOGRAPHY &amp; VISION
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
                Curious mind.<br />
                <em className="font-display italic font-normal liquid-gradient-text">
                  Analytical thinking.
                </em>
                <br />
                Intelligent solutions<span className="fullstop-round" aria-hidden="true" />
              </h2>
              <div className="p-6 rounded-2xl bg-[var(--bg-pill)] border border-[var(--border-subtle)]">
                <span className="text-xs font-mono font-bold text-[var(--accent-cyan)] uppercase tracking-wider block mb-2">
                  Academic Focus
                </span>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Graduating with high honors from KPR College of Arts Science and Research.
                  Specialized in translating noisy datasets into clean training vectors and building intuitive interfaces for generative AI.
                </p>
              </div>
            </div>

            {/* Right Story & Pillars */}
            <div className="lg:col-span-7 flex flex-col gap-6 scroll-reveal">
              <p className="text-lg md:text-xl font-medium text-[var(--text-primary)] leading-relaxed">
                Hello! I&apos;m Varsha, an aspiring Data Scientist and AI Engineer based in Tamil Nadu, India.
                My work centers on the intersection of data integrity, machine learning algorithms, and real-world deployment.
              </p>

              <p className="text-sm md:text-base text-[var(--text-muted)] leading-relaxed">
                I enjoy building practical solutions across Data Science, Machine Learning, Deep Learning,
                Computer Vision, NLP, and Generative AI. Currently expanding my expertise in LLM applications,
                Retrieval-Augmented Generation (RAG), and agentic workflows through hands-on implementations.
              </p>

              <p className="text-sm md:text-base text-[var(--text-muted)] leading-relaxed">
                Additionally, with practical experience in automated web scraping utilizing BeautifulSoup and Selenium,
                I don&apos;t just analyze static spreadsheets; I harvest and structure live web intelligence from scratch.
              </p>

              <div className="pt-2">
                <a
                  href="#education"
                  onClick={(e) => scrollToSection(e, 'education')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-cyan)] hover:text-[var(--accent-blue)] transition-colors group cursor-pointer"
                >
                  <span>Explore academic journey</span>
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider variant="from-surface" direction="right" speed={13} phaseOffset={-2.5} />

      {/* --- SKILLS SECTION (Interactive Filter & Search) --- */}
      <section id="skills" className="relative z-10 pt-12 pb-20 md:pt-16 md:pb-28 px-4 md:px-8">
        {/* Kinetic Scroll Text Train */}
        <div className="mb-14 md:mb-20 -mx-4 md:-mx-8">
          <ScrollTextTrain
            items={[
              'SKILLS & TOOLS',
              'PYTHON & SQL',
              'DEEP LEARNING',
              'NLP & COMPUTER VISION',
              'LANGCHAIN & RAG',
              'MODEL DEPLOYMENT',
              'DATA PIPELINES',
            ]}
            direction="right"
            speed={30}
            scrollMultiplier={0.4}
            badgeLabel="CAPABILITIES"
          />
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="max-w-2xl mb-12 scroll-reveal">
            <p className="text-xs tracking-[0.2em] font-extrabold text-[var(--accent-cyan)] uppercase mb-2">
              TECHNICAL CAPABILITIES
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
              My technical{' '}
              <em className="font-display italic font-normal liquid-gradient-text">
                universe
              </em><span className="fullstop-round" aria-hidden="true" />
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              A structured toolkit shaped by academic rigor, self-directed research, and real project implementations.
            </p>
          </div>

          {/* Skill Groups Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillGroups.map((group) => {
              return (
                <div
                  key={group.number}
                  className="scroll-reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-7 shadow-xs hover:border-[var(--accent-cyan)]/60 transition-all w-full flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="text-xs font-mono font-bold text-[var(--accent-cyan)]">
                        {group.number}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight">
                        {group.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[var(--text-muted)] mb-5 leading-relaxed">
                      {group.summary}
                    </p>

                    {/* Skill Pills */}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-pill)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition-all cursor-default"
                        >
                          <span>{item.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <WaveDivider variant="to-surface" direction="left" speed={10} phaseOffset={-4.2} />

      {/* --- EDUCATION & TIMELINE --- */}
      <section id="education" className="relative z-10 pt-12 pb-20 md:pt-16 md:pb-28 px-4 md:px-8 bg-[var(--bg-section-surface)]">
        {/* Kinetic Scroll Text Train */}
        <div className="mb-14 md:mb-20 -mx-4 md:-mx-8">
          <ScrollTextTrain
            items={[
              'ACADEMIC MILESTONES',
              'BHARATHIAR UNIVERSITY',
              'RANK #03 HOLDER',
              'AI & ML GRADUATE',
              'MATHEMATICAL MODELING',
              'CGPA 8.92',
              'RESEARCH & EXCELLENCE',
            ]}
            direction="left"
            speed={28}
            scrollMultiplier={0.4}
            badgeLabel="ACADEMICS"
          />
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header */}
            <div className="lg:col-span-5 scroll-reveal">
              <p className="text-xs tracking-[0.2em] font-extrabold text-[var(--accent-cyan)] uppercase mb-3">
                ACADEMIC BACKGROUND
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
                A quick look at<br />
                <em className="font-display italic font-normal liquid-gradient-text">
                  my journey
                </em><span className="fullstop-round" aria-hidden="true" />
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                A strong mathematical foundation coupled with hands-on departmental leadership in Artificial Intelligence.
              </p>
              <div className="p-5 rounded-2xl bg-[var(--bg-pill)] border border-[var(--border-subtle)]">
                <span className="text-xs font-mono font-bold text-[var(--accent-cyan)] uppercase tracking-wider block mb-1.5">
                  University Rank Honor
                </span>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Secured 3rd Rank across Bharathiar University in the Department of AI &amp; Machine Learning with an 8.92 CGPA.
                </p>
              </div>
            </div>

            {/* Right Clean Editorial Timeline */}
            <div className="lg:col-span-7 border-t border-[var(--border-subtle)]">
              {/* Item 01 */}
              <article className="scroll-reveal-card grid grid-cols-[45px_1fr] sm:grid-cols-[60px_1fr] gap-4 sm:gap-6 py-7 sm:py-8 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-xs sm:text-sm font-bold text-[var(--accent-cyan)]">
                  01
                </span>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--accent-cyan)] block mb-1">
                    Currently Pursuing &bull; 2025 — Present
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] mb-1">
                    Advanced Data Science &amp; AI Program
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mb-2">
                    Entri Elevate
                  </p>
                  <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                    Specialized training mastering end-to-end Machine Learning pipelines, Deep Learning, Computer Vision, Generative AI (RAG &amp; Agents), and Cloud MLOps deployment architectures.
                  </p>
                </div>
              </article>

              {/* Item 02 */}
              <article className="scroll-reveal-card grid grid-cols-[45px_1fr] sm:grid-cols-[60px_1fr] gap-4 sm:gap-6 py-7 sm:py-8 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-xs sm:text-sm font-bold text-[var(--accent-cyan)]">
                  02
                </span>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--accent-cyan)] block mb-1">
                    2023 — 2026
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] mb-1">
                    B.Sc. Artificial Intelligence &amp; Machine Learning
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mb-2">
                    KPR College of Arts Science &amp; Research &bull; Bharathiar University
                  </p>
                  <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                    CGPA: 8.92 / 10 &bull; Ranked 3rd across Bharathiar University, Department of AI &amp; ML. Rigorous coursework covering Statistical Mathematics, Data Structures, Neural Networks, Computer Vision, and NLP.
                  </p>
                </div>
              </article>

              {/* Item 03 */}
              <article className="scroll-reveal-card grid grid-cols-[45px_1fr] sm:grid-cols-[60px_1fr] gap-4 sm:gap-6 py-7 sm:py-8 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-xs sm:text-sm font-bold text-[var(--accent-cyan)]">
                  03
                </span>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--accent-cyan)] block mb-1">
                    2021 — 2023
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] mb-1">
                    Higher Secondary Certificate (HSC)
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mb-2">
                    State Board of Tamil Nadu
                  </p>
                  <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                    Percentage: 88.6% distinction, majoring in Computer Science, Higher Mathematics, and Physics with strong analytical computation foundations.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider variant="from-surface" direction="right" speed={14} phaseOffset={-1.8} />

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="relative z-10 pt-12 pb-20 md:pt-16 md:pb-28 px-4 md:px-8">
        {/* Kinetic Scroll Text Train */}
        <div className="mb-14 md:mb-20 -mx-4 md:-mx-8">
          <ScrollTextTrain
            items={[
              'FEATURED PROJECTS',
              'COMPUTER VISION',
              'YOLO11 & BYTETRACK',
              'AUDIO TRANSFORMERS',
              'CARDIOSIGNAL 1D CNN',
              'RESUMATCH AI',
              'END-TO-END ML',
            ]}
            direction="right"
            speed={32}
            scrollMultiplier={0.4}
            badgeLabel="PORTFOLIO"
          />
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="max-w-2xl mb-12 scroll-reveal">
            <p className="text-xs tracking-[0.2em] font-extrabold text-[var(--accent-cyan)] uppercase mb-2">
              SELECTED WORK
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
              Things I&apos;ve{' '}
              <em className="font-display italic font-normal liquid-gradient-text">
                engineered
              </em><span className="fullstop-round" aria-hidden="true" />
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Practical experiments where raw information is converted into clear, verifiable intelligence.
            </p>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full">
            {projects.map((project, index) => {
              const isFeaturedLast = projects.length % 2 === 1 && index === projects.length - 1
              return (
                <div
                  key={project.number}
                  className={`scroll-reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-xs hover:border-[var(--accent-cyan)]/60 transition-all flex flex-col group w-full ${
                    isFeaturedLast ? 'md:col-span-2 md:flex-row' : ''
                  }`}
                >
                  {/* Project Image (Top on cards/mobile, Left on full-width last card) */}
                  <div
                    className={`relative w-full h-52 sm:h-64 overflow-hidden border-b border-[var(--border-subtle)] bg-slate-950 shrink-0 ${
                      isFeaturedLast
                        ? 'md:w-1/2 md:h-auto md:min-h-[300px] md:border-b-0 md:border-r'
                        : ''
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-[center_25%] transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-slate-950/35 pointer-events-none" />

                    {/* Overlay Number & Category Pills */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold text-sky-300 bg-slate-950/75 backdrop-blur-md border border-white/15 shrink-0">
                        #{project.number}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider text-white/95 uppercase bg-slate-950/75 backdrop-blur-md border border-white/15 truncate">
                        {project.type}
                      </span>
                    </div>
                  </div>

                  {/* Card Text & Actions (Bottom on cards/mobile, Right on full-width last card) */}
                  <div
                    className={`flex-1 flex flex-col justify-between p-5 sm:p-6 ${
                      isFeaturedLast ? 'md:w-1/2 md:p-8' : ''
                    }`}
                  >
                    <div>
                      {/* Title & Short Description */}
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] mb-1.5 line-clamp-2 group-hover:text-[var(--accent-cyan)] transition-colors">
                        {project.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed line-clamp-2 mb-4 ${
                          isFeaturedLast ? 'md:line-clamp-3' : ''
                        }`}
                      >
                        {project.description}
                      </p>

                    {/* Compact Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-pill)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-pill)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-cyan)] hover:underline cursor-pointer"
                    >
                      <span>View More</span>
                      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <div className="flex items-center gap-3.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-cyan)] hover:text-[var(--text-primary)] transition-colors"
                          aria-label={`Open live demo for ${project.title}`}
                        >
                          <ExternalLink size={13} />
                          <span>Live</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        aria-label="View Source on GitHub"
                      >
                        <GithubIcon size={14} />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              )
            })}
          </div>
        </div>
      </section>

      <WaveDivider variant="to-surface" direction="left" speed={12} phaseOffset={-5.5} />

      {/* --- CERTIFICATIONS & DISTINCTIONS --- */}
      <section id="certificates" className="relative z-10 pt-12 pb-16 md:pt-14 md:pb-20 px-4 md:px-8 bg-[var(--bg-section-surface)]">
        {/* Kinetic Scroll Text Train */}
        <div className="mb-10 md:mb-14 -mx-4 md:-mx-8">
          <ScrollTextTrain
            items={[
              'VERIFIED CREDENTIALS',
              'AI SPECIALIZATIONS',
              'DATA SCIENCE AWARDS',
              'PROFESSIONAL CERTIFIED',
              'HACKATHON WINS',
              'CONTINUOUS LEARNING',
            ]}
            direction="left"
            speed={28}
            scrollMultiplier={0.4}
            badgeLabel="CREDENTIALS"
          />
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="max-w-2xl mb-8 scroll-reveal">
            <p className="text-xs tracking-[0.2em] font-extrabold text-[var(--accent-cyan)] uppercase mb-2">
              VERIFIABLE CREDENTIALS
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
              Proof of{' '}
              <em className="font-display italic font-normal liquid-gradient-text">
                curiosity
              </em><span className="fullstop-round" aria-hidden="true" />
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Continuous commitment to state-of-the-art AI, machine learning engineering, and academic distinctions.
            </p>
          </div>

          {/* Minimal Small Certifications Grid (No gradient bg, flat clean surface) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {credentials.map((cert) => {
              const renderCertIcon = () => {
                switch (cert.iconType) {
                  case 'datascience':
                    return <Brain size={16} className="text-[var(--accent-cyan)]" />
                  case 'analytics':
                    return <Database size={16} className="text-[var(--accent-teal)]" />
                  case 'prompt':
                    return <Sparkles size={16} className="text-[var(--accent-blue)]" />
                  case 'ml':
                    return <Cpu size={16} className="text-[var(--accent-cyan)]" />
                  default:
                    return <Award size={16} className="text-[var(--accent-cyan)]" />
                }
              }

              return (
                <div
                  key={cert.id}
                  className="rounded-2xl bg-white dark:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)]/70 p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Row: Icon + ID and Category Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                        {renderCertIcon()}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold text-[var(--text-muted)] px-2 py-0.5 rounded-full bg-slate-50 dark:bg-slate-800/60 border border-[var(--border-subtle)]">
                          {cert.badge}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[var(--accent-cyan)]">
                          #{cert.id}
                        </span>
                      </div>
                    </div>

                    {/* Issuer */}
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-cyan)] mb-1">
                      <Check size={12} className="text-[var(--accent-teal)] shrink-0" />
                      <span className="truncate">{cert.issuer}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm sm:text-[15px] font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors leading-snug line-clamp-2 mb-2">
                      {cert.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2 mb-3">
                      {cert.summary}
                    </p>
                  </div>

                  {/* Footer with Date & View Action */}
                  <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <span className="text-[11px] text-[var(--text-muted)] font-mono">
                      {cert.date}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-cyan)] hover:text-[var(--accent-blue)] group-hover:translate-x-0.5 transition-all cursor-pointer p-0 bg-transparent border-none"
                    >
                      <span>View</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <WaveDivider variant="from-surface" direction="right" speed={11.5} phaseOffset={-3.1} />

      {/* --- CONTACT SECTION (Fixed Form & Functional Mailto) --- */}
      <section id="contact" className="relative z-10 pt-12 pb-20 md:pt-16 md:pb-28 px-4 md:px-8">
        {/* Kinetic Scroll Text Train */}
        <div className="mb-14 md:mb-20 -mx-4 md:-mx-8">
          <ScrollTextTrain
            items={[
              'GET IN TOUCH',
              'START A PROJECT',
              'DATA SCIENCE ROLES',
              'AI OPPORTUNITIES',
              "LET'S COLLABORATE",
              'HIRE VARSHA',
              'CONNECT TODAY',
            ]}
            direction="right"
            speed={30}
            scrollMultiplier={0.4}
            badgeLabel="CONNECT"
          />
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Contact Info */}
          <div className="scroll-reveal">
            <p className="text-xs tracking-[0.2em] font-extrabold text-[var(--accent-cyan)] uppercase mb-3">
              GET IN TOUCH
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08] mb-5">
              Have an interesting problem?<br />
              <em className="font-display italic font-normal liquid-gradient-text">
                Let&apos;s solve it together
              </em><span className="fullstop-round" aria-hidden="true" />
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed mb-8 max-w-md">
              Open to full-time roles, internships, and data science collaborations starting in 2026.
              Feel free to reach out directly via email or the form.
            </p>

            <div className="space-y-3.5 mb-8 text-sm">
              <a
                href="mailto:varshhhh6@gmail.com"
                className="inline-flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--accent-cyan)] transition-colors group font-semibold"
              >
                <span className="w-8 h-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-cyan)] group-hover:scale-105 transition-transform">
                  <Mail size={15} />
                </span>
                <span>varshhhh6@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-[var(--text-muted)]">
                <span className="w-8 h-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-cyan)]">
                  <MapPin size={15} />
                </span>
                <span>Tiruppur, Tamil Nadu, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
              <a
                href="https://github.com/varshh-hub"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors group"
              >
                <GithubIcon size={14} />
                <span>GitHub</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <span className="text-[var(--border-subtle)]">•</span>
              <a
                href="https://www.linkedin.com/in/varsha-a-4038ab290/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors group"
              >
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <span className="text-[var(--border-subtle)]">•</span>
              <a
                href="https://www.youtube.com/@heyavarshhhh"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors group"
              >
                <YoutubeIcon size={14} />
                <span>YouTube</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Clean Form Card */}
          <div className="w-full relative z-20">
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-7 sm:p-9 shadow-xs w-full">
              {formSent ? (
                <div className="py-8 sm:py-10 flex flex-col items-center text-center space-y-4">
                  {/* Success Icon */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/30 shadow-[0_8px_20px_-4px_rgba(16,185,129,0.30)]">
                    <Check size={28} className="stroke-[2.5]" />
                  </div>

                  <div className="space-y-1.5 max-w-sm">
                    <h3 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
                      Message Submitted Successfully!
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      Thank you for reaching out, <strong className="text-[var(--text-primary)]">{formState.name}</strong>. Your message has been sent successfully. I will get back to you shortly.
                    </p>
                  </div>

                  {/* Send Another Message Button */}
                  <div className="pt-3 w-full max-w-xs">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="liquid-button-primary w-full !py-3 !text-xs sm:!text-sm cursor-pointer justify-center"
                    >
                      <RotateCcw size={15} />
                      <span>Send Another Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleFormSubmit} className="space-y-6">
                  {/* Honeypot bot trap (invisible to humans) */}
                  <input
                    type="text"
                    name="hp"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', opacity: 0, zIndex: -1, width: 0, height: 0, pointerEvents: 'none' }}
                  />

                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                      Your Name 
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState({ ...formState, name: e.target.value })
                        if (formError) setFormError('')
                      }}
                      placeholder="Varsha"
                      className="w-full bg-transparent border-b border-[var(--border-subtle)] focus:border-[var(--accent-cyan)] py-2.5 outline-none text-base sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-subtle)] transition-colors cursor-text touch-auto"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                      Email Address 
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState({ ...formState, email: e.target.value })
                        if (formError) setFormError('')
                      }}
                      placeholder="varsha@example.com"
                      className="w-full bg-transparent border-b border-[var(--border-subtle)] focus:border-[var(--accent-cyan)] py-2.5 outline-none text-base sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-subtle)] transition-colors cursor-text touch-auto"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                      Your Message 
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState({ ...formState, message: e.target.value })
                        if (formError) setFormError('')
                      }}
                      placeholder="Tell me a bit about your idea or opportunity..."
                      className="w-full bg-transparent border-b border-[var(--border-subtle)] focus:border-[var(--accent-cyan)] py-2.5 outline-none text-base sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-subtle)] transition-colors resize-y cursor-text touch-auto"
                    />
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="liquid-button-primary group w-full !py-3.5 !text-xs sm:!text-sm cursor-pointer justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {formSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Sending message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send a message</span>
                          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[11px] sm:text-xs text-[var(--text-subtle)] leading-relaxed">
                      By submitting this form, you agree to be contacted back regarding your message. Your details will remain completely private and spam-free.
                    </p>

                    {formError && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs font-semibold text-center">
                        {formError}
                      </div>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER (Curved Liquid Horizon Start Point) --- */}
      <div className="relative z-10 w-full overflow-hidden leading-none pointer-events-none select-none -mb-[1px]">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 md:h-18 block text-[var(--bg-surface)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="footer-curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--border-subtle)" stopOpacity="0.3" />
              <stop offset="25%" stopColor="var(--accent-cyan)" stopOpacity="0.5" />
              <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.85" />
              <stop offset="75%" stopColor="var(--accent-cyan)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--border-subtle)" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          {/* Seamless Surface Fill connecting smoothly to footer body */}
          <path
            d="M 0,60 C 440,6 1000,6 1440,60 L 1440,61 L 0,61 Z"
            fill="var(--bg-surface)"
          />
          {/* Elegant Curved Horizon Line with Theme Cyan Gradient Highlight */}
          <path
            d="M 0,60 C 440,6 1000,6 1440,60"
            fill="none"
            stroke="url(#footer-curve-grad)"
            strokeWidth="1.75"
          />
        </svg>
      </div>

      <footer className="relative z-10 pt-6 sm:pt-8 pb-8 px-4 md:px-8 bg-[var(--bg-surface)] overflow-hidden">
        {/* Giant Cursive Varsha Watermark (Showing 70% from top, bottom 30% cut off cleanly by overflow-hidden) */}
        <div aria-hidden="true" className="footer-watermark">
          Varsha
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          
          {/* Main 3-Column Footer Area */}
          <div className="relative pt-4 pb-14">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Col 1: Brand & Profile */}
              <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0284c7] to-[#0ea5e9] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <span className="font-script text-lg font-bold leading-none">V</span>
                  </div>
                  <span className="font-script text-2xl font-bold tracking-normal text-[var(--text-primary)]">
                    Varsha<span className="text-[var(--accent-cyan)]">.</span>
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed mb-5 max-w-sm mx-auto md:mx-0">
                  B.Sc. AI &amp; ML undergraduate passionate about end-to-end data pipelines, exploratory modeling, computer vision, and building practical GenAI applications.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2.5">
                  {/* GitHub with Tooltip matching Hero */}
                  <div className="relative group/tip flex items-center justify-center">
                    <a
                      href="https://github.com/varshh-hub"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Profile"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none"
                    >
                      <GithubIcon size={16} />
                    </a>
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                      <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                        GitHub
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn with Tooltip matching Hero */}
                  <div className="relative group/tip flex items-center justify-center">
                    <a
                      href="https://www.linkedin.com/in/varsha-a-4038ab290/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn Profile"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none"
                    >
                      <LinkedinIcon size={16} />
                    </a>
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                      <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                        LinkedIn
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                      </div>
                    </div>
                  </div>

                  {/* YouTube with Tooltip matching Hero */}
                  <div className="relative group/tip flex items-center justify-center">
                    <a
                      href="https://www.youtube.com/@heyavarshhhh"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Varsha - YouTube"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none"
                    >
                      <YoutubeIcon size={16} />
                    </a>
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                      <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                        YouTube
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                      </div>
                    </div>
                  </div>

                  {/* Email with Tooltip matching Hero */}
                  <div className="relative group/tip flex items-center justify-center">
                    <a
                      href="mailto:varshhhh6@gmail.com"
                      aria-label="Send Email"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-none cursor-pointer"
                    >
                      <Mail size={16} />
                    </a>
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-all duration-200 ease-out transform group-hover/tip:-translate-y-1 z-30">
                      <div className="relative px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md">
                        Email
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Col 2: Navigation */}
              <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                <p className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-[0.16em] mb-4 text-center md:text-left">
                  Navigation
                </p>
                <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 sm:gap-x-8 text-xs sm:text-[13px] text-center md:text-left max-w-xs mx-auto md:mx-0">
                  <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors">Home</a>
                  <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors">About</a>
                  <a href="#education" onClick={(e) => scrollToSection(e, 'education')} className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors">Education</a>
                  <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')} className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors">Skills</a>
                  <a href="#certificates" onClick={(e) => scrollToSection(e, 'certificates')} className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors">Certifications</a>
                  <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors">Projects</a>
                  <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors">Contact</a>
                </div>
              </div>

              {/* Col 3: Location & University */}
              <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
                <p className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-[0.16em] mb-4 text-center md:text-left">
                  Location &amp; University
                </p>
                <div className="space-y-2.5 text-xs sm:text-[13px] text-[var(--text-muted)] flex flex-col items-center md:items-start">
                  <div className="flex items-center justify-center md:justify-start gap-2 text-[var(--text-primary)] font-medium">
                    <MapPin size={15} className="text-[var(--accent-cyan)] shrink-0 mt-0.5" />
                    <span>Tiruppur, Tamil Nadu, India</span>
                  </div>
                  <p className="text-[var(--text-muted)]">
                    Bharathiar University
                  </p>
                  <p className="text-[var(--text-subtle)] text-[11px]">
                    Timezone: IST (UTC+05:30)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sub-footer Bar */}
          <div className="border-t border-[var(--border-subtle)] pt-6 flex flex-col lg:grid lg:grid-cols-3 items-center gap-4 text-xs text-[var(--text-muted)] relative z-10 text-center">
            <span suppressHydrationWarning className="lg:justify-self-start lg:text-left">
              &copy; {new Date().getFullYear()} Varsha Portfolio. All rights reserved.
            </span>

            <span className="lg:justify-self-center">
              Made with <span className="animate-heart-blink text-base sm:text-lg text-[var(--accent-cyan)] align-middle leading-none mx-0.5 cursor-default">&hearts;</span> by Varsha
            </span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="lg:justify-self-end inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--bg-pill)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer font-medium text-xs group"
            >
              <span>Back to top</span>
              <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </footer>

      {/* --- PROJECT DEEP DIVE MODAL --- */}
      {selectedProject && (
        <div className="liquid-modal-backdrop backdrop-blur-md" onClick={() => setSelectedProject(null)}>
          <div
            className="liquid-modal-content !overflow-hidden flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Fixed Modal Header (X button never scrolls out of view) */}
            <div className="shrink-0 flex items-start justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold text-[var(--accent-cyan)] uppercase tracking-wider block mb-0.5">
                  {selectedProject.type}
                </span>
                <h3 className="text-base sm:text-xl font-bold tracking-tight leading-snug">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="shrink-0 p-1.5 rounded-full hover:bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div
              className="flex-1 min-h-0 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 space-y-4 sm:space-y-5 text-xs sm:text-sm text-[var(--text-secondary)]"
              data-lenis-prevent
            >
              <div className="relative w-full h-36 sm:h-48 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-slate-950">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] mb-1">Overview</h4>
                <p className="text-[var(--text-muted)] leading-relaxed">{selectedProject.description}</p>
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] mb-1">Problem Statement</h4>
                <p className="text-[var(--text-muted)] leading-relaxed">{selectedProject.problem}</p>
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] mb-1">Architectural Solution</h4>
                <p className="text-[var(--text-muted)] leading-relaxed">{selectedProject.solution}</p>
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] mb-2">Key Highlights &amp; Metrics</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                  {selectedProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="px-3.5 py-2.5 sm:p-3 rounded-xl bg-[var(--bg-pill)] flex items-center justify-between sm:block sm:text-center"
                    >
                      <div className="text-[11px] sm:hidden font-medium text-[var(--text-muted)]">{m.label}</div>
                      <div className="text-sm sm:text-base font-mono font-extrabold text-[var(--accent-cyan)]">{m.value}</div>
                      <div className="hidden sm:block text-[10px] text-[var(--text-muted)]">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full bg-[var(--bg-pill)] font-medium text-[var(--text-secondary)]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Fixed Responsive Modal Footer */}
            <div className="shrink-0 px-4 py-3.5 sm:px-6 sm:py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-button-secondary w-full sm:w-auto justify-center whitespace-nowrap !py-2.5 sm:!py-2 !px-4 !text-xs !gap-2"
                >
                  <GithubIcon size={14} className="shrink-0" />
                  <span>View Repository</span>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="liquid-button-secondary w-full sm:w-auto justify-center whitespace-nowrap !py-2.5 sm:!py-2 !px-4 !text-xs !gap-2"
                  >
                    <ExternalLink size={14} className="shrink-0" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.body.style.overflow = ''
                  if (typeof window !== 'undefined' && (window as any).lenis) {
                    ;(window as any).lenis.start()
                  }
                  setSelectedProject(null)
                  setTimeout(() => {
                    const target = document.getElementById('contact')
                    if (target) {
                      if (typeof window !== 'undefined' && (window as any).lenis) {
                        ;(window as any).lenis.scrollTo(target, { duration: 1.2, offset: 0 })
                      } else {
                        target.scrollIntoView({ behavior: 'smooth' })
                      }
                    }
                  }, 50)
                }}
                className="liquid-button-primary w-full sm:w-auto justify-center whitespace-nowrap !py-2.5 sm:!py-2 !px-4 !text-xs !gap-1.5 cursor-pointer"
              >
                <span>Discuss Project</span>
                <ArrowRight size={14} className="shrink-0" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* --- RESUME PREVIEW MODAL --- */}
      {resumeModalOpen && (
        <div className="liquid-modal-backdrop backdrop-blur-md" onClick={() => setResumeModalOpen(false)}>
          <div className="liquid-modal-content p-6 md:p-8 max-w-2xl" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)] mb-5">
              <div className="flex items-center gap-2">
                <FileText size={20} className="text-[var(--accent-cyan)]" />
                <div>
                  <h3 className="text-lg font-bold tracking-tight">Varsha A — Curriculum Vitae</h3>
                  <span className="text-[11px] text-[var(--text-muted)]">Data Scientist &bull; AI / ML Engineer &bull; Class of 2026</span>
                </div>
              </div>
              <button
                onClick={() => setResumeModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Resume Content Summary */}
            <div className="space-y-4 text-xs text-[var(--text-secondary)] max-h-[60vh] overflow-y-auto pr-2">
              <div className="p-4 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-subtle)]">
                <h4 className="font-bold text-[var(--text-primary)] mb-1">Career Goal</h4>
                <p className="text-[var(--text-muted)] leading-relaxed">
                  Aspiring Data Scientist seeking to build predictive models, scalable automated scrapers, and generative AI systems to solve real business challenges.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] text-sm mb-2">Education</h4>
                <div className="space-y-2">
                  <div className="border-l-2 border-[var(--accent-cyan)] pl-3">
                    <div className="font-bold text-[var(--text-primary)]">B.Sc. in Artificial Intelligence &amp; Machine Learning</div>
                    <div className="text-[var(--text-muted)]">KPR College of Arts Science &amp; Research &bull; 2023 — 2026</div>
                    <div className="text-[var(--accent-blue)] font-semibold">CGPA: 8.92 &bull; Bharathiar University Rank 3</div>
                  </div>
                  <div className="border-l-2 border-[var(--accent-teal)] pl-3">
                    <div className="font-bold text-[var(--text-primary)]">Higher Secondary Certificate (HSC)</div>
                    <div className="text-[var(--text-muted)]">Computer Science with Mathematics &bull; 88.6%</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] text-sm mb-2">Technical Core</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div><strong>Languages:</strong> Python, SQL, JavaScript, HTML5/CSS3</div>
                  <div><strong>ML / DL:</strong> Scikit-learn, PyTorch, TensorFlow, OpenCV</div>
                  <div><strong>AI &amp; LLMs:</strong> LangChain, LangGraph, RAG, Prompt Engineering</div>
                  <div><strong>Automation:</strong> Selenium, BeautifulSoup, Streamlit, Flask</div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[var(--text-primary)] text-sm mb-2">Projects Highlight</h4>
                <ul className="list-disc pl-4 space-y-1 text-[var(--text-muted)]">
                  <li><strong>Real-Time Object Detection &amp; Tracking:</strong> Multi-object tracking, zone monitoring, and speed analytics with YOLO11, OpenCV, and ByteTrack.</li>
                  <li><strong>MYSTIC MOTION (CV VFX):</strong> 21-point MediaPipe hand tracking generating 7 procedural magic visual effects in real time.</li>
                  <li><strong>Environmental Sound Classification (AST):</strong> Fine-tuned Audio Spectrogram Transformer on ESC-50 achieving 93.50% accuracy (0.9325 Macro-F1).</li>
                  <li><strong>CardioSignal (ECG 1D CNN):</strong> MIT-BIH arrhythmia classification with record-wise splitting and threshold optimization (0.883 ROC-AUC).</li>
                  <li><strong>ResuMatch AI:</strong> 204K-pair resume–job matcher achieving 97.59% Random Forest accuracy with Flask &amp; Gemini API skill analysis.</li>
                </ul>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => handleResumeDownload('modal', e)}
                  disabled={Boolean(downloadingResumeSource)}
                  className="liquid-button-primary !py-2 !px-4 !text-xs !gap-2 cursor-pointer disabled:cursor-wait"
                >
                  {downloadingResumeSource === 'modal' ? (
                    <Loader2 size={14} className="animate-spin text-white" />
                  ) : (
                    <Download size={14} />
                  )}
                  <span>Download PDF</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="liquid-button-secondary !py-2 !px-4 !text-xs !gap-2 cursor-pointer"
                >
                  <span>Print</span>
                </button>
              </div>
              <a
                href="mailto:varshhhh6@gmail.com?subject=Interview%20Invitation%20for%20Varsha%20A"
                className="liquid-button-secondary !py-2 !px-4 !text-xs !gap-2"
              >
                <Mail size={14} />
                <span>Invite to Interview</span>
              </a>
            </div>
          </div>
        </div>
      )}
      {/* --- CERTIFICATE PREVIEW MODAL --- */}
      {selectedCert && (
        <div className="liquid-modal-backdrop backdrop-blur-md" onClick={() => setSelectedCert(null)}>
          <div
            className="liquid-modal-content p-5 sm:p-7 max-w-3xl" data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)] mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[var(--bg-pill)] text-[var(--accent-cyan)]">
                  <Award size={22} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)]">
                    {selectedCert.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--accent-cyan)]">{selectedCert.issuer}</span>
                    <span>&bull;</span>
                    <span>{selectedCert.date}</span>
                    <span>&bull;</span>
                    <span className="text-[var(--accent-teal)] font-mono">{selectedCert.status}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full hover:bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-pill)] mb-4 max-h-[60vh] flex items-center justify-center p-2">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-auto max-h-[56vh] object-contain rounded-xl"
              />
            </div>

            <div className="flex items-center justify-end text-xs pt-1">
              <a
                href={selectedCert.image}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs transition-colors shadow-xs"
              >
                <Download size={14} />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
