document.addEventListener('DOMContentLoaded', () => {
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP is not loaded. Check if ./libs/gsap.min.js is available');
        return;
    }

    // Animation configurations
    const config = {
        header: {
            y: -50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        },
        title: {
            scale: 0.5,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        },
        subtitle: {
            y: 20,
            opacity: 0,
            duration: 0.5
        },
        mainContent: {
            y: 100,
            opacity: 0,
            duration: 0.8,
            ease: 'power4.out'
        },
        uploadForm: {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        }
    };

    // Initial animations when page loads
    const tl = gsap.timeline();
    
    tl.from('.header', config.header)
      .from('.header h1', config.title, '-=0.5')
      .from('.subtitle', config.subtitle, '-=0.3')
      .from('.main-content', config.mainContent, '-=0.2')
      .from('.upload-form', config.uploadForm, '-=0.4');

    // DOM Elements
    const elements = {
        uploadBtn: document.querySelector('.upload-btn'),
        fileInput: document.querySelector('input[type="file"]'),
        form: document.querySelector('.upload-form'),
        fileLabel: document.querySelector('.file-label')
    };

    // Validation
    if (!elements.uploadBtn || !elements.fileInput) {
        console.error('Required elements not found. Check your HTML structure.');
        return;
    }

    // File validation configuration
    const fileValidation = {
        allowedTypes: ['.pdf', '.doc', '.docx'],
        maxSize: 5 * 1024 * 1024, // 5MB
        validateFile: (file) => {
            const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
            return fileValidation.allowedTypes.includes(fileExtension) && file.size <= fileValidation.maxSize;
        }
    };

    // Event Handlers
    const handlers = {
        onButtonEnter: () => {
            gsap.to(elements.uploadBtn, {
                scale: 1.05,
                duration: 0.3,
                ease: 'power2.out'
            });
        },
        onButtonLeave: () => {
            gsap.to(elements.uploadBtn, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        },
        onFileChange: () => {
            if (elements.fileInput.files.length > 0) {
                gsap.to(elements.fileLabel, {
                    scale: 1.05,
                    color: '#ff4500',
                    duration: 0.3,
                    yoyo: true,
                    repeat: 1
                });
            }
        },
        onFormSubmit: (e) => {
            e.preventDefault();
            
            const file = elements.fileInput.files[0];
            
            if (!file || !fileValidation.validateFile(file)) {
                alert('Please upload a valid PDF or Word document (max 5MB)');
                return;
            }

            gsap.to(elements.uploadBtn, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1
            });

            // Add your form submission logic here
            console.log('Form submitted!', file.name);
        }
    };

    // Event Listeners
    elements.uploadBtn.addEventListener('mouseenter', handlers.onButtonEnter);
    elements.uploadBtn.addEventListener('mouseleave', handlers.onButtonLeave);
    elements.fileInput.addEventListener('change', handlers.onFileChange);
    elements.form.addEventListener('submit', handlers.onFormSubmit);
});