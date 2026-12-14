(() => {

    const projects = document.querySelectorAll('.project');

    projects.forEach(project => {

        let targetX = 0;
        let targetY = 0;

        let currentX = 0;
        let currentY = 0;

        project.addEventListener('mousemove', (e) => {

            const rect = project.getBoundingClientRect();

            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            targetX = (y - 0.5) * -40;
            targetY = (x - 0.5) * 40;

        });

        project.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
        });

        function animate() {

            currentX += (targetX - currentX) * 0.1;
            currentY += (targetY - currentY) * 0.1;

            project.style.transform = `
                rotateX(${currentX}deg)
                rotateY(${currentY}deg)
            `;

            requestAnimationFrame(animate);
        }

        animate();

    });

    const videoBox = document.querySelectorAll('.project-video');

    videoBox.forEach(box => {
        const video = box.querySelector('video');

        box.addEventListener('mouseenter', () => {
            video.currentTime = 0;
            video.play();
        });

        box.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    });

    const projectWrap = document.querySelectorAll('.project-wrap');

    window.addEventListener('scroll', () => {

        projectWrap.forEach((section, index) => {

            const rect = section.getBoundingClientRect();

            if (rect.top <= window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {

                document.body.className = `wrap${index + 1}`;

            }

        });

    });
})();