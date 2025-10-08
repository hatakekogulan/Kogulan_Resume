document.addEventListener('DOMContentLoaded', () => {
    // 1. Set the current year in the footer
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // 2. Simple interactivity: Highlight skill on hover (using JS for an extra touch)
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add a class for visual change
            card.style.transform = 'scale(1.05)';
            card.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.5)';
        });

        card.addEventListener('mouseleave', () => {
            // Remove the visual change
            card.style.transform = 'translateY(0)'; // Reset from CSS rule
            card.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.3)'; // Reset from CSS rule
            
            // Re-apply the CSS transform rule if you want the hover effect from CSS to still work
            // Since the CSS handles the main hover, this JS is mostly illustrative.
            // For this specific example, the CSS is better for performance.
            // Let's use the JS for a different, unique effect instead:
            card.style.transition = 'transform 0.2s ease-out, box-shadow 0.2s ease-out';
            card.style.transform = 'translateY(-5px)'; 
            card.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.4)';
        });
    });

    // Note: The primary hover effect for skill-card is handled in CSS for better performance.
    // The JS snippet above is an example of what you could do for more complex interactions.
});