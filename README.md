# 🖼️ Interactive Lightbox Gallery

A responsive, dynamic image gallery featuring an interactive modal viewing experience. This project demonstrates foundational DOM manipulation, event-driven programming, and utility-first CSS styling using modern HTML5 capabilities.

### 🔗 Links
- **Live Demo URL:** https://alexandredark-glitch.github.io/Simple-lightbox-gallery-with-JS-and-Tailwind
- **Source Code:** https://github.com/Alexandredark-glitch/Simple-lightbox-gallery-with-JS-and-Tailwind

### 🛠️ Built With
<div align="left">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
</div>

### 🚀 Key Technical Highlights

- **Modern Web APIs:** Leveraged the native HTML5 `<dialog>` element and its built-in JavaScript methods (`showModal()` and `close()`) to manage state and accessibility natively, avoiding the overhead of heavy third-party modal libraries.
- **Dynamic DOM Manipulation:** Authored vanilla JavaScript event listeners to dynamically inject high-resolution image sources (`src`) and context-aware accessibility tags (`alt`) on demand, reducing the initial page load payload.
- **Utility-First Responsive Design:** Utilized Tailwind CSS to rapidly construct a mobile-first fluid layout, smoothly transitioning from a vertical flex column to a horizontal gallery grid (`md:flex-row`) using viewport breakpoints.
- **Advanced Visual States:** Implemented modern UI aesthetics using Tailwind's `backdrop-blur-sm` and `bg-black/50` opacity utilities directly on the dialog's backdrop pseudo-element, ensuring a clean, focused user experience when the modal is active.
