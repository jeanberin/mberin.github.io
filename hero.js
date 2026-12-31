// Background video: the poster shows first, then the clips play on repeat.
(function () {
    const hero = document.querySelector('.hero');
    const video = document.querySelector('.hero-video');
    if (!hero || !video) return;

    function fit() { hero.style.setProperty('--hero-top', (hero.getBoundingClientRect().top + window.scrollY) + 'px'); }
    fit();
    window.addEventListener('resize', fit);

    const small = window.matchMedia('(max-width: 700px)').matches;
    const name = small ? 'mobile' : 'desktop';
    video.poster = 'video/poster-' + name + '.webp';

    // Keep the still image for people who ask for less motion or less data.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) {
        video.removeAttribute('autoplay');
        return;
    }

    let visible = true;
    function play() { if (visible) video.play().catch(function () {}); }

    window.addEventListener('load', function () {
        fit();
        video.muted = true;
        video.src = 'video/clinic-' + name + '.mp4';
        play();
        // Some phones block autoplay (for example in low power mode): start on the first touch.
        document.addEventListener('pointerdown', play, { once: true });
        // Save battery while the hero is off screen.
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                if (visible) play(); else video.pause();
            }).observe(hero);
        }
    });
})();
