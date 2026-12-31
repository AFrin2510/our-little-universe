
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // BACKGROUND STARS
    // ==========================================

    const starsContainer = document.getElementById("stars");

    if (starsContainer) {
        starsContainer.innerHTML = "";

        for (let i = 0; i < 70; i++) {
            const star = document.createElement("span");
            star.className = "star";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.animationDelay = Math.random() * 4 + "s";
            starsContainer.appendChild(star);
        }
    }


    // ==========================================
    // FLOATING HEARTS
    // ==========================================

    const heartsContainer = document.getElementById("floatingHearts");

    if (heartsContainer) {
        heartsContainer.innerHTML = "";

        for (let i = 0; i < 15; i++) {
            const heart = document.createElement("span");
            heart.className = "floating-heart";
            heart.style.left = Math.random() * 100 + "%";
            heart.style.animationDuration = (7 + Math.random() * 8) + "s";
            heart.style.animationDelay = Math.random() * 8 + "s";
            heartsContainer.appendChild(heart);
        }
    }


    // ==========================================
    // OPEN SURPRISE
    // ==========================================

    const openButton = document.getElementById("openSurprise");
    const welcomePage = document.getElementById("welcomePage");
    const surprisePage = document.getElementById("surprisePage");
    const envelope = document.getElementById("envelope");

    if (openButton && welcomePage && surprisePage) {

        openButton.addEventListener("click", function (event) {

            event.preventDefault();

            if (openButton.disabled) return;

            openButton.disabled = true;

            if (envelope) {
                envelope.classList.add("envelope-open");
            }

            setTimeout(function () {

                welcomePage.classList.add("page-hidden");
                welcomePage.style.display = "none";

                surprisePage.classList.add("page-visible");
                surprisePage.style.display = "block";

                openButton.disabled = false;

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 700);
        });
    }


    // ==========================================
    // ANIME STORY SLIDESHOW
    // ==========================================

    const animeSlideshow = document.getElementById("animeSlideshow");

    if (animeSlideshow) {

        const animeSlides =
            animeSlideshow.querySelectorAll(".anime-scene-card");

        const previousButton =
            animeSlideshow.querySelector(".anime-slide-prev");

        const nextButton =
            animeSlideshow.querySelector(".anime-slide-next");

        const slideDots =
            animeSlideshow.querySelectorAll(".anime-slide-dot");

        const slideCounter =
            animeSlideshow.querySelector(".anime-slide-count");

        let currentAnimeSlide = 0;
        let animeSlideTimer = null;

        const slideInterval = 5000;

        // Show selected slide

        function showAnimeSlide(index) {

            if (animeSlides.length === 0) return;

            currentAnimeSlide =
                (index + animeSlides.length) % animeSlides.length;

            animeSlides.forEach(function (slide, slideIndex) {

                const isActive = slideIndex === currentAnimeSlide;

                slide.classList.toggle("active", isActive);
                slide.setAttribute("aria-hidden", String(!isActive));
            });

            slideDots.forEach(function (dot, dotIndex) {

                const isActive = dotIndex === currentAnimeSlide;

                dot.classList.toggle("active", isActive);

                if (isActive) {
                    dot.setAttribute("aria-current", "true");
                } else {
                    dot.removeAttribute("aria-current");
                }
            });

            if (slideCounter) {
                slideCounter.textContent =
                    (currentAnimeSlide + 1) +
                    " / " +
                    animeSlides.length;
            }
        }

        // Move to next slide

        function nextAnimeSlide() {
            showAnimeSlide(currentAnimeSlide + 1);
        }

        // Move to previous slide

        function previousAnimeSlide() {
            showAnimeSlide(currentAnimeSlide - 1);
        }

        // Stop existing timer

        function stopAnimeSlideshow() {

            if (animeSlideTimer !== null) {
                clearInterval(animeSlideTimer);
                animeSlideTimer = null;
            }
        }

        // Start automatic slideshow

        function startAnimeSlideshow() {

            stopAnimeSlideshow();

            if (animeSlides.length > 1) {

                animeSlideTimer = setInterval(function () {

                    nextAnimeSlide();

                }, slideInterval);
            }
        }

        // Manual controls

        if (animeSlides.length > 0) {

            showAnimeSlide(0);

            if (previousButton) {
                previousButton.addEventListener("click", function () {
                    previousAnimeSlide();
                    startAnimeSlideshow();
                });
            }

            if (nextButton) {
                nextButton.addEventListener("click", function () {
                    nextAnimeSlide();
                    startAnimeSlideshow();
                });
            }

            slideDots.forEach(function (dot, index) {

                dot.addEventListener("click", function () {
                    showAnimeSlide(index);
                    startAnimeSlideshow();
                });
            });

            // Start automatic slideshow immediately

            startAnimeSlideshow();

            // Pause only when browser tab is hidden

            document.addEventListener("visibilitychange", function () {

                if (document.hidden) {
                    stopAnimeSlideshow();
                } else {
                    startAnimeSlideshow();
                }
            });
        }
    }


    // ==========================================
    // PLANET POPUPS
    // ==========================================

    const planetCards = document.querySelectorAll(".planet-card");
    const messagePopup = document.getElementById("messagePopup");
    const popupTitle = document.getElementById("popupTitle");
    const popupMessage = document.getElementById("popupMessage");

    planetCards.forEach(function (card) {

        card.addEventListener("click", function () {

            if (popupTitle) {
                popupTitle.textContent = card.dataset.title || "";
            }

            if (popupMessage) {
                popupMessage.textContent = card.dataset.message || "";
            }

            if (messagePopup) {
                messagePopup.classList.add("popup-visible");
                messagePopup.style.display = "flex";
            }
        });
    });

    function hidePopup() {

        if (messagePopup) {
            messagePopup.classList.remove("popup-visible");
            messagePopup.style.display = "none";
        }
    }

    const closePopup = document.getElementById("closePopup");
    const popupCloseButton = document.getElementById("popupCloseButton");

    if (closePopup) {
        closePopup.addEventListener("click", hidePopup);
    }

    if (popupCloseButton) {
        popupCloseButton.addEventListener("click", hidePopup);
    }

    if (messagePopup) {
        messagePopup.addEventListener("click", function (event) {

            if (event.target === messagePopup) {
                hidePopup();
            }
        });
    }


    // ==========================================
    // QUIZ QUESTIONS
    // ==========================================

    const quizQuestions = [

        {
            question: "When did our unexpected bond begin? 🌙",
            answers: [
                "1 January 2024 🌹",
                "14 February 2024 💗",
                "1 January 2025 ✨"
            ],
            correct: 0,
            feedback:
                "Of course! 1 January 2024 — our unexpected beginning. ❤️"
        },

        {
            question: "What nickname do I call you? 🧸",
            answers: [
                "Chellam 💕",
                "Kuttypaiyeley 🥹",
                "Thangam 🌹"
            ],
            correct: 1,
            feedback:
                "You know it! My Kuttypaiyeley! 😘"
        },

        {
            question: "What makes our bond special? 🦋",
            answers: [
                "Understanding each other",
                "Little everyday moments",
                "Both of these ❤️"
            ],
            correct: 2,
            feedback:
                "Exactly! It's all those little things together. 💗"
        },

        {
            question: "What do I treasure most? 🥹",
            answers: [
                "Expensive gifts 🎁",
                "Our little memories 🌙",
                "Fancy surprises ✨"
            ],
            correct: 1,
            feedback:
                "Yes! Our memories are more precious than anything. 🤍"
        },

        {
            question: "What do I wish for our journey? ♾️",
            answers: [
                "More adventures together 🌍",
                "More laughter and understanding 💕",
                "All of these ❤️"
            ],
            correct: 2,
            feedback:
                "That's right! Here's to all our chapters ahead. ♾️"
        }

    ];


    // ==========================================
    // QUIZ ELEMENTS
    // ==========================================

    const quizCounter = document.getElementById("quizCounter");
    const quizProgress = document.getElementById("quizProgress");
    const quizQuestion = document.getElementById("quizQuestion");
    const quizAnswers = document.getElementById("quizAnswers");
    const quizFeedback = document.getElementById("quizFeedback");
    const quizNext = document.getElementById("quizNext");
    const quizCard = document.getElementById("quizCard");
    const quizFinale = document.getElementById("quizFinale");
    const quizRestart = document.getElementById("quizRestart");

    let currentQuestion = 0;
    let quizScore = 0;
    let answerSelected = false;


    // ==========================================
    // DISPLAY QUIZ QUESTIONS
    // ==========================================

    function showQuizQuestion() {

        if (!quizAnswers || !quizQuestion || !quizNext) {
            return;
        }

        const question = quizQuestions[currentQuestion];

        answerSelected = false;

        if (quizCounter) {
            quizCounter.textContent =
                "QUESTION " +
                (currentQuestion + 1) +
                " OF " +
                quizQuestions.length;
        }

        if (quizProgress) {
            quizProgress.style.width =
                ((currentQuestion + 1) / quizQuestions.length * 100) + "%";
        }

        quizQuestion.textContent = question.question;

        if (quizFeedback) {
            quizFeedback.textContent = "";
        }

        quizNext.hidden = true;
        quizAnswers.innerHTML = "";

        question.answers.forEach(function (answer, index) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-answer";
            button.textContent = answer;

            button.addEventListener("click", function () {

                if (answerSelected) return;

                answerSelected = true;

                const isCorrect = index === question.correct;

                if (isCorrect) {

                    quizScore++;

                    button.classList.add("correct-answer");

                    if (quizFeedback) {
                        quizFeedback.textContent = question.feedback;
                    }

                } else {

                    button.classList.add("wrong-answer");

                    if (quizFeedback) {
                        quizFeedback.textContent =
                            "A little mix-up! The correct answer is: " +
                            question.answers[question.correct] +
                            " 💗";
                    }
                }

                const allButtons =
                    quizAnswers.querySelectorAll(".quiz-answer");

                allButtons.forEach(function (item, itemIndex) {

                    item.disabled = true;

                    if (itemIndex === question.correct) {
                        item.classList.add("correct-answer");
                    }
                });

                quizNext.textContent =
                    currentQuestion === quizQuestions.length - 1
                        ? "See Your Surprise 🎁"
                        : "Next Question ➜";

                quizNext.hidden = false;
            });

            quizAnswers.appendChild(button);
        });
    }


    // ==========================================
    // NEXT QUESTION
    // ==========================================

    if (quizNext && quizCard && quizFinale) {

        quizNext.addEventListener("click", function () {

            currentQuestion++;

            if (currentQuestion < quizQuestions.length) {

                showQuizQuestion();

            } else {

                quizCard.hidden = true;
                quizFinale.hidden = false;
            }
        });
    }


    // ==========================================
    // RESTART QUIZ
    // ==========================================

    if (quizRestart) {

        quizRestart.addEventListener("click", function () {

            currentQuestion = 0;
            quizScore = 0;

            if (quizCard) {
                quizCard.hidden = false;
            }

            if (quizFinale) {
                quizFinale.hidden = true;
            }

            showQuizQuestion();
        });
    }


    // ==========================================
    // START QUIZ
    // ==========================================

    if (quizAnswers && quizQuestion && quizNext) {
        showQuizQuestion();
    }


    // ==========================================
    // FINAL SURPRISE LETTER
    // ==========================================

    const openFinalLetter = document.getElementById("openFinalLetter");
    const letterOverlay = document.getElementById("letterOverlay");
    const closeFinalLetter = document.getElementById("closeFinalLetter");
    const letterEnvelope = document.getElementById("letterEnvelope");
    const letterPaper = document.getElementById("letterPaper");

    let letterTimers = [];


    // OPEN THE LETTER

    if (openFinalLetter && letterOverlay) {

        openFinalLetter.addEventListener("click", function (event) {

            event.preventDefault();

            letterTimers.forEach(clearTimeout);
            letterTimers = [];

            letterOverlay.style.display = "flex";
            letterOverlay.classList.add("letter-visible");

            if (letterEnvelope) {
                letterEnvelope.style.display = "block";
                letterEnvelope.classList.remove("envelope-revealed");
            }

            if (letterPaper) {
                letterPaper.style.display = "none";
                letterPaper.classList.remove("paper-visible");
            }

            letterTimers.push(setTimeout(function () {

                if (letterEnvelope) {
                    letterEnvelope.classList.add("envelope-revealed");
                }

            }, 500));

            letterTimers.push(setTimeout(function () {

                if (letterEnvelope) {
                    letterEnvelope.style.display = "none";
                }

                if (letterPaper) {
                    letterPaper.style.display = "block";
                    letterPaper.classList.add("paper-visible");
                }

            }, 1300));

        });
    }


    // ==========================================
    // CLOSE THE LETTER
    // ==========================================

    function closeLetter() {

        letterTimers.forEach(clearTimeout);
        letterTimers = [];

        if (letterOverlay) {
            letterOverlay.classList.remove("letter-visible");
            letterOverlay.style.display = "none";
        }

        if (letterEnvelope) {
            letterEnvelope.style.display = "block";
            letterEnvelope.classList.remove("envelope-revealed");
        }

        if (letterPaper) {
            letterPaper.style.display = "none";
            letterPaper.classList.remove("paper-visible");
        }
    }

    if (closeFinalLetter) {
        closeFinalLetter.addEventListener("click", closeLetter);
    }

    if (letterOverlay) {

        letterOverlay.addEventListener("click", function (event) {

            if (event.target === letterOverlay) {
                closeLetter();
            }
        });
    }


    // ==========================================
    // ESCAPE KEY
    // ==========================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            hidePopup();
            closeLetter();
        }
    });

});
