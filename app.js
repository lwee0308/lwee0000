document.addEventListener('DOMContentLoaded', () => {
    // Mini Chart Animation
    const bars = document.querySelectorAll('.mini-chart .bar');
    
    // Simulate live data updates
    setInterval(() => {
        bars.forEach((bar, index) => {
            if (index !== bars.length - 1) { // Skip the last highlighted bar to keep it dominant
                const currentHeight = parseInt(bar.style.height);
                const variance = Math.floor(Math.random() * 20) - 10; // -10 to +10 change
                let newHeight = currentHeight + variance;
                
                // Keep within bounds
                newHeight = Math.max(10, Math.min(newHeight, 80));
                
                bar.style.height = `${newHeight}%`;
            } else {
                // Occasional dramatic huat jump
                if (Math.random() > 0.8) {
                    bar.style.height = '100%';
                    bar.style.filter = 'drop-shadow(0 0 15px var(--gold))';
                    setTimeout(() => {
                        bar.style.height = '85%';
                        bar.style.filter = 'none';
                    }, 500);
                }
            }
        });
    }, 2000);

    // Subtle parallax effect on mouse move
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            heroVisual.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
});
