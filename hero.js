// Background video: the poster shows first and the video loads after the page.
window.addEventListener('load', function () {
    const video = document.querySelector('.hero-video');
    const button = document.querySelector('.hero-pause');
    if (!video) return;

    const small = window.matchMedia('(max-width: 700px)').matches;
    video.poster = 'video/poster-' + (small ? 'mobile' : 'desktop') + '.webp';

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
    function label() {
        button.textContent = video.paused ? '▶' : '❚❚';
        button.setAttribute('aria-label', (video.paused ? 'Play' : 'Pause') + ' background video');
    }
    function start() {
        if (!video.src) video.src = 'video/clinic-' + (small ? 'mobile' : 'desktop') + '.mp4';
        video.muted = true;
        video.play().catch(label);
    }
    video.addEventListener('play', label);
    video.addEventListener('pause', label);
    button.addEventListener('click', function () { video.paused ? start() : video.pause(); });
    if (still) label(); else start();
});
