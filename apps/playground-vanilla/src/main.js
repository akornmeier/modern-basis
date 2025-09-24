// Import Modern Basis components
import '@modern-basis/components';

// Import design tokens CSS
import '@modern-basis/tokens/css';

// Demo interactions
document.addEventListener('DOMContentLoaded', () => {
  // Loading button demo
  const loadingDemo = document.getElementById('loading-demo');
  if (loadingDemo) {
    loadingDemo.addEventListener('click', () => {
      loadingDemo.loading = true;
      loadingDemo.textContent = 'Loading...';
      
      setTimeout(() => {
        loadingDemo.loading = false;
        loadingDemo.textContent = 'Success!';
        
        setTimeout(() => {
          loadingDemo.textContent = 'Click to Load';
        }, 2000);
      }, 3000);
    });
  }

  // Form demo
  const form = document.getElementById('demo-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('modern-button[type="submit"]');
      const formData = new FormData(form);
      
      // Show loading state
      submitBtn.loading = true;
      submitBtn.textContent = 'Submitting...';
      
      setTimeout(() => {
        submitBtn.loading = false;
        submitBtn.textContent = 'Submitted!';
        
        // Show success message
        const message = document.createElement('div');
        message.textContent = `Form submitted successfully! Name: ${document.getElementById('name').value}, Email: ${document.getElementById('email').value}`;
        message.style.cssText = `
          padding: 1rem;
          margin: 1rem 0;
          background: var(--success, #10b981);
          color: white;
          border-radius: var(--radius-md, 0.375rem);
        `;
        
        form.appendChild(message);
        
        setTimeout(() => {
          message.remove();
          submitBtn.textContent = 'Submit';
          form.reset();
        }, 3000);
      }, 2000);
    });
  }

  // Performance monitoring
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'measure' && entry.name.includes('modern-button')) {
        console.log(`Component render time: ${entry.duration}ms`);
      }
    }
  });
  
  observer.observe({ entryTypes: ['measure'] });
  
  // Accessibility demonstration
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      // Highlight that tab navigation works with components
      const focusedElement = document.activeElement;
      if (focusedElement.tagName === 'MODERN-BUTTON') {
        console.log('Tab navigation working with modern-button');
      }
    }
  });

  console.log('🚀 Modern Basis Vanilla Playground loaded');
  console.log('📦 Components loaded:', document.querySelectorAll('modern-button').length);
});