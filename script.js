
        const form = document.getElementById('contact-form-2');
        const messageBox = document.getElementById('message-box');
        function isElementInViewport(el) {
            const rect = el.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
        window.addEventListener('scroll', () => {
            const animatedElements = document.querySelectorAll('.animate-on-scroll');
            animatedElements.forEach(el => {
                if (isElementInViewport(el)) {
                    el.classList.add('is-visible');
                }
            });
        });
        
        window.onload = () => {
             const animatedElements = document.querySelectorAll('.animate-on-scroll');
            animatedElements.forEach(el => {
                if (isElementInViewport(el)) {
                    el.classList.add('is-visible');
                }
            });
        };

        form.addEventListener('submit', function(event) {
            event.preventDefault();
            console.log('Form submitted!');
            
            messageBox.style.display = 'block';

            setTimeout(() => {
                messageBox.style.display = 'none';
            }, 3000);

            form.reset();
        });