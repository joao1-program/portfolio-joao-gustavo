document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation Logic
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 75; // Point before bottom of screen
        
        reveals.forEach((reveal) => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // Portfolio Slider Logic
    const track = document.getElementById('portfolio-track');
    const prevBtn = document.getElementById('prev-project-btn');
    const nextBtn = document.getElementById('next-project-btn');
    const dots = document.querySelectorAll('#portfolio-dots button');

    if (track && dots.length > 0) {
        let currentIndex = 0;
        const totalSlides = track.children.length;

        const updateSlider = (index) => {
            currentIndex = (index + totalSlides) % totalSlides;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            // Pause any playing videos when sliding
            track.querySelectorAll('video').forEach(v => v.pause());

            dots.forEach((dot, i) => {
                if (i === currentIndex) {
                    dot.className = "w-3 h-3 rounded-full bg-primary transition-all cursor-pointer";
                } else {
                    dot.className = "w-3 h-3 rounded-full bg-white/20 hover:bg-white/40 transition-all cursor-pointer";
                }
            });
        };


        if (prevBtn) {
            prevBtn.addEventListener('click', () => updateSlider(currentIndex - 1));
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => updateSlider(currentIndex + 1));
        }

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => updateSlider(i));
        });
    }
});

