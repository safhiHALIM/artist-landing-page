You are an expert Webflow developer and front-end designer.  
Generate a complete artist portfolio website using **HTML, CSS, and vanilla JavaScript** only.  
The style, structure, and aesthetic must be inspired by high-end clean portfolio templates like the one provided:  
– Minimalist layout  
– Soft colors  
– Rounded sections  
– Beautiful hero section with large portrait  
– Modern grid for portfolio works  
– Smooth micro-interactions  
– Elegant typography hierarchy  
– White/gray background with soft shadows  

Follow the instructions strictly:

====================================================
                STRUCTURE REQUIREMENTS
====================================================

Create 3 separate files:
1. index.html  
2. styles.css  
3. script.js  

Each must include a small README comment at the top explaining Webflow compatibility (class names, CMS suggestions).

====================================================
                  DESIGN & STYLE
====================================================

General look:
- Minimalist, premium, artistic, soft UI.
- Light background (#F4F6F7 / #FAFAFA).
- Neutral gray + black typography.
- Rounded corners (12px–26px).
- Soft shadows (airy, subtle).
- Smooth layout spacing (padding 80–120px).
- Use CSS variables for colors, fonts, shadows.

Typography:
- Large bold name (artist name) in hero.
- Elegant sans-serif for paragraphs and UI.
- Fluid typography using clamp().

Color palette:
--bg: #F7F9FA  
--text-main: #111  
--muted: #666  
--accent: #111  
--card: #FFFFFF  
--shadow-soft: 0 10px 40px rgba(0,0,0,0.05)

Images:
- Use placeholder images with correct aspect ratios.
- Use loading="lazy" everywhere.

====================================================
              PAGE SECTIONS TO INCLUDE
====================================================

1) **Header (sticky)**  
- Logo (artist initials).  
- Nav: Home, About, Gallery, Services, Contact.  
- CTA button "Hire Me" or "Work With Me".  
- Mobile hamburger (animated with JS).

2) **Hero Section**  
- Large portrait of the artist (mock image).  
- Left text block:  
  - Hi, I Am [Artist Name]  
  - Short artistic tagline  
  - Social icons (IG, BeHance, Dribbble, TikTok, etc.)  
  - “Explore My Work” button  
- Rounded container for portrait area.

3) **Mini Gallery Strip** (below hero)  
- Horizontally scrollable gallery of 4–6 images.  
- Smooth scroll JS.  
- Rounded image cards.

4) **About Me Section**  
- Clean two-column layout.  
- Artist bio with personality.  
- List of categories (Fashion, Photography, Digital Art, Music, etc.).  
- A small card on the side with a rotating 3D-like object or immersive image.

5) **Stats Block**  
- Example: “98% Client Satisfaction”, “+120 Projects”, “10 Years Experience”.  
- Keep it modern and artistic.

6) **Gallery / Portfolio Grid**  
- CMS-friendly section (add HTML comment: <!-- CMS: Portfolio Collection -->).  
- 6–12 grid items.  
- Each card has:  
    - Image  
    - Title  
    - Category  
    - Hover animation (zoom-in + shadow).

7) **Services Section**  
- Icons + text (Branding, Illustration, Photography, Web Design…).  
- Minimalistic cards with hover effects.

8) **Testimonials Slider**  
- Simple JS slider.  
- Rounded container.  
- Dot indicators.

9) **Footer**  
- Artist logo  
- Quick links  
- Socials  
- Copyright

====================================================
            ANIMATIONS & INTERACTIONS
====================================================

Use only vanilla JS + CSS transitions:
- Fade-up on scroll (with IntersectionObserver).
- Smooth hover transitions (200–350ms).
- Mobile nav slide-in.
- Slider with auto-play optional.

Explain in comments how to convert these into Webflow Interactions.

====================================================
              RESPONSIVENESS REQUIREMENTS
====================================================

Mobile-first.  
Breakpoints:  
- 640px  
- 1024px  
- 1440px  

Constraints:
- Perfect spacing on mobile.  
- Stack columns elegantly.  
- Hamburger menu fully functional.  
- Gallery grid becomes 1–2 columns on mobile.

====================================================
                WEBFLOW COMPATIBILITY
====================================================

Make all class names Webflow-friendly:
- Use semantic + BEM names  
  Examples:  
  .header  
  .nav-link  
  .hero  
  .hero__title  
  .about-section  
  .gallery-grid  
  .service-card  
  .testimonial-slider  

DO NOT use IDs for styling.  
Add comments suggesting which sections should be Webflow CMS (Gallery, Testimonials).

====================================================
                    DELIVERABLES
====================================================

Output all 3 files in 3 separate code blocks:

1) index.html  
2) styles.css  
3) script.js  

Each file must contain:
- A README comment at the top  
- Clean, readable, BEAUTIFUL code  
- No inline CSS  
- No external libraries  
- All images with placeholders  

Now generate the full code following everything above.
