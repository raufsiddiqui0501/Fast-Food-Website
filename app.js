document.querySelector('.btn-login').addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('loginModal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        });

  
        document.querySelector('.btn-signup').addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('signupModal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        });

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        window.addEventListener('click', function(e) {
            const loginModal = document.getElementById('loginModal');
            const signupModal = document.getElementById('signupModal');
            
            if (e.target === loginModal) {
                closeModal('loginModal');
            }
            if (e.target === signupModal) {
                closeModal('signupModal');
            }
        });


        function switchToSignup() {
            closeModal('loginModal');
            document.getElementById('signupModal').style.display = 'block';
        }

        function switchToLogin() {
            closeModal('signupModal');
            document.getElementById('loginModal').style.display = 'block';
        }
        function handleLogin(e) {
            e.preventDefault();
            alert('Login Successful! Welcome back!');
            closeModal('loginModal');
        }
        function handleSignup(e) {
            e.preventDefault();
            alert('Signup Successful! Welcome to Tasty Bites!');
            closeModal('signupModal');
        }
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
        document.querySelectorAll('.btn-add').forEach(btn => {
            btn.addEventListener('click', function() {
                const originalText = this.textContent;
                this.textContent = '✓ Added';
                this.style.background = '#27ae60';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                }, 2000);
            });
        });

        const sections = document.querySelectorAll('section');
        const navLinksAll = document.querySelectorAll('.nav-links a');

        window.addEventListener('scroll', function() {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinksAll.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });