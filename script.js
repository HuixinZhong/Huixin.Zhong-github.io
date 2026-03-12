{\rtf1\ansi\ansicpg936\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 +   1 // ============================================\
+   2 // \uc0\u23548 \u33322 \u26639 \u28378 \u21160 \u25928 \u26524 \
+   3 // ============================================\
+   4 const navbar = document.querySelector('.navbar');\
+   5 let lastScroll = 0;\
+   6 \
+   7 window.addEventListener('scroll', () => \{\
+   8     const currentScroll = window.pageYOffset;\
+   9     \
+  10     // \uc0\u28378 \u21160 \u26102 \u28155 \u21152 \u38452 \u24433 \
+  11     if (currentScroll > 50) \{\
+  12         navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';\
+  13     \} else \{\
+  14         navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.08)';\
+  15     \}\
+  16     \
+  17     lastScroll = currentScroll;\
+  18 \});\
+  19 \
+  20 // ============================================\
+  21 // \uc0\u24179 \u28369 \u28378 \u21160 \u21040 \u38170 \u28857 \
+  22 // ============================================\
+  23 document.querySelectorAll('a[href^="#"]').forEach(anchor => \{\
+  24     anchor.addEventListener('click', function (e) \{\
+  25         const href = this.getAttribute('href');\
+  26         \
+  27         // \uc0\u21482 \u22788 \u29702 \u38170 \u28857 \u38142 \u25509 \
+  28         if (href !== '#' && href.startsWith('#')) \{\
+  29             e.preventDefault();\
+  30             const target = document.querySelector(href);\
+  31             \
+  32             if (target) \{\
+  33                 const navbarHeight = navbar.offsetHeight;\
+  34                 const targetPosition = target.getBoundingOffset() - navbarHeight - 20;\
+  35                 \
+  36                 window.scrollTo(\{\
+  37                     top: targetPosition,\
+  38                     behavior: 'smooth'\
+  39                 \});\
+  40             \}\
+  41         \}\
+  42     \});\
+  43 \});\
+  44 \
+  45 // \uc0\u33719 \u21462 \u20803 \u32032 \u30456 \u23545 \u20110 \u25991 \u26723 \u30340 \u20301 \u32622 \
+  46 Element.prototype.getBoundingOffset = function() \{\
+  47     let top = 0;\
+  48     let element = this;\
+  49     \
+  50     do \{\
+  51         top += element.offsetTop || 0;\
+  52         element = element.offsetParent;\
+  53     \} while (element);\
+  54     \
+  55     return top;\
+  56 \};\
+  57 \
+  58 // ============================================\
+  59 // \uc0\u23548 \u33322 \u38142 \u25509 \u39640 \u20142 \
+  60 // ============================================\
+  61 const sections = document.querySelectorAll('section[id]');\
+  62 const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');\
+  63 \
+  64 function highlightNavigation() \{\
+  65     const scrollPosition = window.pageYOffset + 100;\
+  66     \
+  67     sections.forEach(section => \{\
+  68         const sectionTop = section.offsetTop;\
+  69         const sectionHeight = section.offsetHeight;\
+  70         const sectionId = section.getAttribute('id');\
+  71         \
+  72         if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) \{\
+  73             navLinks.forEach(link => \{\
+  74                 link.classList.remove('active');\
+  75                 if (link.getAttribute('href') === `#$\{sectionId\}`) \{\
+  76                     link.classList.add('active');\
+  77                 \}\
+  78             \});\
+  79         \}\
+  80     \});\
+  81 \}\
+  82 \
+  83 window.addEventListener('scroll', highlightNavigation);\
+  84 \
+  85 // ============================================\
+  86 // \uc0\u31227 \u21160 \u31471 \u33756 \u21333 \u20999 \u25442 \
+  87 // ============================================\
+  88 const createMobileMenu = () => \{\
+  89     const navLinksContainer = document.querySelector('.nav-links');\
+  90     const navBrand = document.querySelector('.nav-brand');\
+  91     \
+  92     // \uc0\u21019 \u24314 \u27721 \u22561 \u33756 \u21333 \u25353 \u38062 \
+  93     const menuButton = document.createElement('button');\
+  94     menuButton.className = 'mobile-menu-button';\
+  95     menuButton.innerHTML = '\uc0\u9776 ';\
+  96     menuButton.style.cssText = `\
+  97         display: none;\
+  98         background: none;\
+  99         border: none;\
+ 100         font-size: 1.5rem;\
+ 101         cursor: pointer;\
+ 102         color: var(--primary-color);\
+ 103         padding: 0.5rem;\
+ 104     `;\
+ 105     \
+ 106     // \uc0\u22312 \u23567 \u23631 \u24149 \u19978 \u26174 \u31034 \u33756 \u21333 \u25353 \u38062 \
+ 107     const mediaQuery = window.matchMedia('(max-width: 768px)');\
+ 108     \
+ 109     const handleMenuToggle = () => \{\
+ 110         if (mediaQuery.matches) \{\
+ 111             menuButton.style.display = 'block';\
+ 112             navLinksContainer.style.display = 'none';\
+ 113         \} else \{\
+ 114             menuButton.style.display = 'none';\
+ 115             navLinksContainer.style.display = 'flex';\
+ 116         \}\
+ 117     \};\
+ 118     \
+ 119     menuButton.addEventListener('click', () => \{\
+ 120         const isVisible = navLinksContainer.style.display === 'flex';\
+ 121         navLinksContainer.style.display = isVisible ? 'none' : 'flex';\
+ 122     \});\
+ 123     \
+ 124     // \uc0\u28857 \u20987 \u23548 \u33322 \u38142 \u25509 \u21518 \u20851 \u38381 \u33756 \u21333 \
+ 125     navLinks.forEach(link => \{\
+ 126         link.addEventListener('click', () => \{\
+ 127             if (mediaQuery.matches) \{\
+ 128                 navLinksContainer.style.display = 'none';\
+ 129             \}\
+ 130         \});\
+ 131     \});\
+ 132     \
+ 133     navBrand.parentElement.insertBefore(menuButton, navLinksContainer);\
+ 134     mediaQuery.addListener(handleMenuToggle);\
+ 135     handleMenuToggle();\
+ 136 \};\
+ 137 \
+ 138 // ============================================\
+ 139 // \uc0\u20803 \u32032 \u36827 \u20837 \u35270 \u21475 \u21160 \u30011 \
+ 140 // ============================================\
+ 141 const observeElements = () => \{\
+ 142     const observerOptions = \{\
+ 143         threshold: 0.1,\
+ 144         rootMargin: '0px 0px -50px 0px'\
+ 145     \};\
+ 146     \
+ 147     const observer = new IntersectionObserver((entries) => \{\
+ 148         entries.forEach(entry => \{\
+ 149             if (entry.isIntersecting) \{\
+ 150                 entry.target.style.opacity = '1';\
+ 151                 entry.target.style.transform = 'translateY(0)';\
+ 152             \}\
+ 153         \});\
+ 154     \}, observerOptions);\
+ 155     \
+ 156     // \uc0\u35266 \u23519 \u38656 \u35201 \u21160 \u30011 \u30340 \u20803 \u32032 \
+ 157     const animatedElements = document.querySelectorAll(\
+ 158         '.content-card, .timeline-item, .experience-card, .publication-card, .achievement-item, .contact-card'\
+ 159     );\
+ 160     \
+ 161     animatedElements.forEach(el => \{\
+ 162         el.style.opacity = '0';\
+ 163         el.style.transform = 'translateY(20px)';\
+ 164         el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';\
+ 165         observer.observe(el);\
+ 166     \});\
+ 167 \};\
+ 168 \
+ 169 // ============================================\
+ 170 // \uc0\u32479 \u35745 \u25968 \u23383 \u21160 \u30011 \
+ 171 // ============================================\
+ 172 const animateStats = () => \{\
+ 173     const stats = document.querySelectorAll('.stat-number');\
+ 174     \
+ 175     const observerOptions = \{\
+ 176         threshold: 0.5\
+ 177     \};\
+ 178     \
+ 179     const observer = new IntersectionObserver((entries) => \{\
+ 180         entries.forEach(entry => \{\
+ 181             if (entry.isIntersecting && !entry.target.classList.contains('animated')) \{\
+ 182                 entry.target.classList.add('animated');\
+ 183                 const text = entry.target.textContent;\
+ 184                 \
+ 185                 // \uc0\u21482 \u23545 \u25968 \u23383 \u36827 \u34892 \u21160 \u30011 \
+ 186                 if (/^\\d+/.test(text)) \{\
+ 187                     const target = parseInt(text);\
+ 188                     let current = 0;\
+ 189                     const increment = target / 30;\
+ 190                     const timer = setInterval(() => \{\
+ 191                         current += increment;\
+ 192                         if (current >= target) \{\
+ 193                             entry.target.textContent = text;\
+ 194                             clearInterval(timer);\
+ 195                         \} else \{\
+ 196                             entry.target.textContent = Math.floor(current) + text.replace(/^\\d+/, '');\
+ 197                         \}\
+ 198                     \}, 50);\
+ 199                 \}\
+ 200             \}\
+ 201         \});\
+ 202     \}, observerOptions);\
+ 203     \
+ 204     stats.forEach(stat => observer.observe(stat));\
+ 205 \};\
+ 206 \
+ 207 // ============================================\
+ 208 // \uc0\u36820 \u22238 \u39030 \u37096 \u25353 \u38062 \
+ 209 // ============================================\
+ 210 const createBackToTop = () => \{\
+ 211     const button = document.createElement('button');\
+ 212     button.className = 'back-to-top';\
+ 213     button.innerHTML = '\uc0\u8593 ';\
+ 214     button.style.cssText = `\
+ 215         position: fixed;\
+ 216         bottom: 30px;\
+ 217         right: 30px;\
+ 218         width: 50px;\
+ 219         height: 50px;\
+ 220         border-radius: 50%;\
+ 221         background: var(--accent-color);\
+ 222         color: white;\
+ 223         border: none;\
+ 224         font-size: 1.5rem;\
+ 225         cursor: pointer;\
+ 226         opacity: 0;\
+ 227         visibility: hidden;\
+ 228         transition: all 0.3s ease;\
+ 229         box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);\
+ 230         z-index: 999;\
+ 231     `;\
+ 232     \
+ 233     button.addEventListener('click', () => \{\
+ 234         window.scrollTo(\{\
+ 235             top: 0,\
+ 236             behavior: 'smooth'\
+ 237         \});\
+ 238     \});\
+ 239     \
+ 240     window.addEventListener('scroll', () => \{\
+ 241         if (window.pageYOffset > 300) \{\
+ 242             button.style.opacity = '1';\
+ 243             button.style.visibility = 'visible';\
+ 244         \} else \{\
+ 245             button.style.opacity = '0';\
+ 246             button.style.visibility = 'hidden';\
+ 247         \}\
+ 248     \});\
+ 249     \
+ 250     button.addEventListener('mouseenter', () => \{\
+ 251         button.style.transform = 'scale(1.1)';\
+ 252     \});\
+ 253     \
+ 254     button.addEventListener('mouseleave', () => \{\
+ 255         button.style.transform = 'scale(1)';\
+ 256     \});\
+ 257     \
+ 258     document.body.appendChild(button);\
+ 259 \};\
+ 260 \
+ 261 // ============================================\
+ 262 // \uc0\u21021 \u22987 \u21270 \
+ 263 // ============================================\
+ 264 document.addEventListener('DOMContentLoaded', () => \{\
+ 265     createMobileMenu();\
+ 266     observeElements();\
+ 267     animateStats();\
+ 268     createBackToTop();\
+ 269     highlightNavigation();\
+ 270     \
+ 271     console.log('\uc0\u55356 \u57225  \u20010 \u20154 \u20027 \u39029 \u24050 \u21152 \u36733 \u23436 \u25104 \u65281 ');\
+ 272 \});\
+ 273 \
+ 274 // ============================================\
+ 275 // \uc0\u22806 \u37096 \u38142 \u25509 \u22312 \u26032 \u26631 \u31614 \u39029 \u25171 \u24320 \
+ 276 // ============================================\
+ 277 document.querySelectorAll('a[href^="http"]').forEach(link => \{\
+ 278     if (!link.hasAttribute('target')) \{\
+ 279         link.setAttribute('target', '_blank');\
+ 280         link.setAttribute('rel', 'noopener noreferrer');\
+ 281     \}\
+ 282 \});}