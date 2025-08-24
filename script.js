document.addEventListener('DOMContentLoaded', function() {
    // Carousel Navigation
    const carouselPrev = document.querySelector('.carousel-arrow.prev');
    const carouselNext = document.querySelector('.carousel-arrow.next');
    const flightCarousel = document.querySelector('.flight-carousel');

    if (carouselPrev && carouselNext && flightCarousel) {
        const cardWidth = flightCarousel.querySelector('.flight-card').offsetWidth + 30; // width + gap
        
        carouselNext.addEventListener('click', function() {
            flightCarousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
        
        carouselPrev.addEventListener('click', function() {
            flightCarousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });
    }

    // Toggle Flight Type (Solo Ida / Ida y Vuelta)
    const toggleOptions = document.querySelectorAll('.toggle-option');
    if (toggleOptions.length) {
        toggleOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remove active class from all options
                toggleOptions.forEach(opt => {
                    opt.classList.remove('active');
                    opt.querySelector('.toggle-circle').classList.remove('active');
                });
                
                // Add active class to clicked option
                this.classList.add('active');
                this.querySelector('.toggle-circle').classList.add('active');
                
                // Show/hide return date based on selection
                const isRoundTrip = this.textContent.includes('Ida y Vuelta');
                const returnDateField = document.querySelector('.form-group:nth-child(4)');
                if (returnDateField) {
                    returnDateField.style.display = isRoundTrip ? 'flex' : 'none';
                }
            });
        });
    }

    // Form Validation
    const searchButton = document.querySelector('.btn-search');
    if (searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            const origin = document.getElementById('desde');
            const destination = document.getElementById('destino');
            const departDate = document.getElementById('ida');
            
            let isValid = true;
            
            if (origin && !origin.value) {
                origin.parentElement.style.borderColor = 'red';
                isValid = false;
            }
            
            if (destination && !destination.value) {
                destination.parentElement.style.borderColor = 'red';
                isValid = false;
            }
            
            if (departDate && !departDate.value) {
                departDate.parentElement.style.borderColor = 'red';
                isValid = false;
            }
            
            // If round trip is selected, validate return date
            const isRoundTrip = document.querySelector('.toggle-option.active')?.textContent.includes('Ida y Vuelta');
            if (isRoundTrip) {
                const returnDate = document.getElementById('vuelta');
                if (returnDate && !returnDate.value) {
                    returnDate.parentElement.style.borderColor = 'red';
                    isValid = false;
                }
            }
            
            if (isValid) {
                alert('Búsqueda realizada con éxito!');
            } else {
                alert('Por favor, complete todos los campos requeridos.');
            }
        });
    }

    // Reset form validation styling on input
    const formInputs = document.querySelectorAll('.input-container input');
    if (formInputs.length) {
        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                this.parentElement.style.borderColor = '';
            });
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', function() {
                // Close all other FAQ items
                faqItems.forEach(faqItem => {
                    const answer = faqItem.querySelector('.faq-answer');
                    const questionIcon = faqItem.querySelector('.faq-question i');
                    
                    if (answer && faqItem !== item) {
                        answer.style.display = 'none';
                        questionIcon.className = 'fas fa-chevron-down';
                    }
                });
                
                // Toggle current FAQ item
                const answer = item.querySelector('.faq-answer');
                const icon = this.querySelector('i');
                
                if (answer) {
                    const isOpen = answer.style.display === 'block';
                    answer.style.display = isOpen ? 'none' : 'block';
                    icon.className = isOpen ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
                }
            });
        });
    }

    // Sidebar Navigation
    const navItems = document.querySelectorAll('.nav-item');
    const contentCards = document.querySelectorAll('.content-card');
    
    if (navItems.length && contentCards.length) {
        navItems.forEach((item, index) => {
            if (index < contentCards.length) {
                item.addEventListener('click', function() {
                    // Scroll to the corresponding content card
                    contentCards[index].scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                });
            }
        });
    }

    // Weather unit toggle
    const unitSelector = document.querySelector('.unit-selector');
    const temperatureElements = document.querySelectorAll('.weather-temp');
    
    if (unitSelector && temperatureElements.length) {
        // Store original Celsius values
        const originalTemps = [...temperatureElements].map(el => {
            return parseInt(el.textContent);
        });
        
        let isCelsius = true;
        
        unitSelector.addEventListener('click', function() {
            isCelsius = !isCelsius;
            
            // Update display
            unitSelector.querySelector('span').textContent = isCelsius ? 'Celsius' : 'Fahrenheit';
            
            // Update temperature values
            temperatureElements.forEach((element, index) => {
                const tempValue = originalTemps[index];
                if (isCelsius) {
                    element.textContent = `${tempValue}º C`;
                } else {
                    const fahrenheit = Math.round((tempValue * 9/5) + 32);
                    element.textContent = `${fahrenheit}º F`;
                }
            });
        });
    }
});
