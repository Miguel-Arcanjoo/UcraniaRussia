document.addEventListener('DOMContentLoaded', () => {
    


    // --- 2. Scroll Progress Bar & Navbar & Back to Top ---
    const progressBar = document.getElementById('progress-bar');
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';

        // Navbar bg
        if (winScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top btn
        if (winScroll > 500) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- 3. Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- 4. Scroll Reveal (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-text');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            
            // Se for um contador, inicia a animação
            if (entry.target.classList.contains('stat-box')) {
                startCounter(entry.target.querySelector('.counter'));
            }
            
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 5. Counters Animation ---
    function startCounter(counterEl) {
        if (!counterEl) return;
        const target = +counterEl.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        
        let current = 0;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counterEl.innerText = Math.ceil(current).toLocaleString('pt-BR');
                requestAnimationFrame(updateCounter);
            } else {
                // Add suffix for billions
                if (target === 150) counterEl.innerText = target + "+";
                else counterEl.innerText = target.toLocaleString('pt-BR');
            }
        };
        updateCounter();
    }

    // --- 6. Lightbox Galeria ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('caption');
    const closeLightbox = document.querySelector('.close-lightbox');
    const galleryImages = document.querySelectorAll('.gallery-img');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.classList.remove('hide');
            lightboxImg.src = img.src;
            captionText.innerHTML = img.alt + " - " + (img.getAttribute('data-caption') || "");
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.classList.add('hide');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.classList.add('hide');
        }
    });


    // --- 8. Quiz Interativo ---
    const quizData = [
        { q: "Qual ano marca o início das tensões diretas com a anexação da Crimeia?", options: ["1991", "2008", "2014", "2022"], answer: 2 },
        { q: "Qual país é conhecido como o 'celeiro da Europa'?", options: ["Rússia", "Polônia", "Bielorrússia", "Ucrânia"], answer: 3 },
        { q: "O que significa a sigla OTAN?", options: ["Organização do Tratado da Aliança Nacional", "Organização do Tratado do Atlântico Norte", "Ordem Tática e Armada de Nações", "Operação Transatlântica Norte-Americana"], answer: 1 },
        { q: "Qual o nome da capital da Ucrânia?", options: ["Moscou", "Minsk", "Kyiv (Kiev)", "Kharkiv"], answer: 2 },
        { q: "Qual destas organizações emitiu um mandado de prisão por crimes de guerra?", options: ["ONU", "Tribunal Penal Internacional", "União Europeia", "Cruz Vermelha"], answer: 1 },
        { q: "Que região da Ucrânia possui forte movimento separatista pró-Rússia?", options: ["Lviv", "Crimeia", "Donbas", "Odesa"], answer: 2 },
        { q: "Qual a principal justificativa alegada pela Rússia para a invasão em 2022?", options: ["Desnazificação e desmilitarização", "Busca por petróleo", "Recuperar armas nucleares", "Combater o terrorismo global"], answer: 0 },
        { q: "Qual foi um dos maiores impactos globais da guerra na economia?", options: ["Queda do dólar", "Inflação nos alimentos e energia", "Fim da produção de carros", "Criação de uma nova moeda"], answer: 1 },
        { q: "A guerra da Ucrânia provocou o maior fluxo de refugiados na Europa desde:", options: ["A Guerra Fria", "A Guerra dos Bálcãs", "A Segunda Guerra Mundial", "A Primeira Guerra Mundial"], answer: 2 },
        { q: "Qual recurso tecnológico moderno foi massivamente usado para ataques e reconhecimento no conflito?", options: ["Submarinos nucleares", "Drones", "Balões meteorológicos", "Cavalaria blindada"], answer: 1 }
    ];

    let currentQuestion = 0;
    let score = 0;

    const questionText = document.getElementById('question-text');
    const optionsGrid = document.getElementById('options-grid');
    const scoreDisplay = document.getElementById('score');
    const nextBtn = document.getElementById('next-btn');
    const quizContainer = document.getElementById('quiz-container');
    const quizResult = document.getElementById('quiz-result');
    const finalScore = document.getElementById('final-score');
    const restartBtn = document.getElementById('restart-quiz');

    function loadQuestion() {
        nextBtn.classList.add('hide');
        const qData = quizData[currentQuestion];
        questionText.innerText = `Pergunta ${currentQuestion + 1} de 10: ${qData.q}`;
        optionsGrid.innerHTML = '';
        
        qData.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.innerText = opt;
            btn.addEventListener('click', () => checkAnswer(index, btn));
            optionsGrid.appendChild(btn);
        });
    }

    function checkAnswer(selectedIndex, btnNode) {
        // Disable all buttons
        const allBtns = optionsGrid.querySelectorAll('button');
        allBtns.forEach(btn => btn.disabled = true);
        
        const correctIndex = quizData[currentQuestion].answer;
        
        if (selectedIndex === correctIndex) {
            btnNode.classList.add('correct');
            score++;
            scoreDisplay.innerText = score;
        } else {
            btnNode.classList.add('wrong');
            allBtns[correctIndex].classList.add('correct');
        }
        
        nextBtn.classList.remove('hide');
    }

    nextBtn.addEventListener('click', () => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            quizContainer.classList.add('hide');
            quizResult.classList.remove('hide');
            finalScore.innerText = score;
        }
    });

    restartBtn.addEventListener('click', () => {
        currentQuestion = 0;
        score = 0;
        scoreDisplay.innerText = score;
        quizResult.classList.add('hide');
        quizContainer.classList.remove('hide');
        loadQuestion();
    });

    // Iniciar o quiz
    loadQuestion();

    // --- 9. Efeito de Partículas Simples no Hero ---
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 'px';
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animation = `float ${Math.random() * 10 + 5}s linear infinite`;
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particlesContainer.appendChild(particle);
    }

    // Definindo a keyframe animation via JS injetada na página
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes float {
            0% { transform: translateY(0) translateX(0); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

});
