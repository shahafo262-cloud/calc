document.addEventListener('DOMContentLoaded', () => {
    const sectionIds = [
        'home-section',
        'demographics-section',
        'success-metrics-section',
        'management-section',
        'additional-questions-section',
        'sustainability-section',
        'final-section',
        'results-section'
    ];

    let currentSectionIndex = 0;
    const totalSections = sectionIds.length - 3;

    const sectionElements = sectionIds.map(id => document.getElementById(id));
    const progressFill = document.querySelector('.progress-fill');
    const sectionCounter = document.querySelector('.section-counter');
    const continueButtons = document.querySelectorAll('.continue-btn');
    const backButtons = document.querySelectorAll('.back-btn');

    // אובייקט המכיל את ההמלצות המתורגמות
    const recommendationsData = {
        'Management': [
            "\"טיפוח שירות לקוחות איכותי בתקופות משבר: תפקידם של מנהלים בשפה מדוברת, מעורבות עובדים וחוסן עובדים.\"",
            "\"יש לכמת את השפעת ניהול הביקורות, ובכך לאפשר למנהלים להחליט האם ובאיזו מידה יש צורך לעסוק בניהול ביקורות.\" ",
            "\"מנהלים שמגיבים בהצלחה להערות בפלטפורמות אלקטרוניות יכולים להפוך לקוח לא מרוצה ללקוח נאמן...\" ",
            "\"המחקר מדגיש כי ניהול יעיל של צוותים ומתן אוטונומיה יכולים לשפר את המוטיבציה והפרודוקטיביות.\" "
        ],
        'Satisfaction': [
            "\"שביעות רצון הלקוחות מייצגת את רמת שביעות הרצון הכוללת של הלקוחות מהשירותים הניתנים.\" ",
            "\"יכולת המלון לטפל ולפתור תלונות של לקוחות משפיעה ישירות על שביעות הרצון והנאמנות העתידית.\"",
            "\"ביקורות צרכנים מקוונות הן מרכיב חדש בתמהיל התקשורת השיווקית.\" ",
            "\"טקסט תגובה ארוך יותר נתפס באופן חיובי על ידי צרכנים, מכיוון שהוא מאפשר התייחסות מקיפה יותר לנושאים, מה שיכול לשפר את דירוגי המלון.\" (Zhang et al., 2020, p. 9)",
            "\"זמן תגובה מהיר יותר קשור לשביעות רצון גבוהה יותר של הצרכן.\" "
        ],
        'Price': [
            "\"המוכר ממקסם את רווחיו על ידי קביעת המחיר שלו.\" ",
            "\"אסטרטגיית התוכן והתמחור האופטימלית של המוכר היא הצעת מידע מלא.\" ",
            "\"המחיר מזוהה כאחד הנושאים החשובים ביותר בביקורות צרכנים.\" "
        ],
        'Sustainability': [
            "\"שילוב קיימות בפעילות המלון משפר את תדמית המותג ומושך לקוחות מודעים לסביבה.\"",
            "\"המחקר מדגיש כי תפיסה חיובית של תיירים כלפי יוזמות סביבתיות יכולה להשפיע באופן משמעותי על בחירת המלון ושביעות רצונם.\""
        ],
        'Design': [
            "\"עיצוב מלון נעים מבחינה ויזואלית ומתוחזק היטב יכול לשפר באופן משמעותי את חווית האורח ולהשפיע על שביעות הרצון הכוללת שלו ועל רצונו לחזור.\"",
            "\"עיצוב חללים ציבוריים, כגון הלובי והמסעדות, משמש כמרכיב מכריע ביצירת רושם ראשוני חיובי ובעיצוב תפיסת האורח לגבי המותג והאיכות של המלון.\""
        ],
        'Availability': [
            "\"הזמינות של שירותים ומענה מהיר מצד הצוות הם גורמים מכריעים בשביעות רצון האורחים.\""
        ],
        'Average booking period': [
            "\"ניתוח תקופות ההזמנה הממוצעות יכול לספק תובנות לגבי דפוסי הביקוש ולסייע באופטימיזציה של אסטרטגיות תמחור ושיווק.\""
        ],
        'Capacity': [
            "\"אופטימיזציה של קיבולת המלון היא חיונית למקסום ההכנסות ולהבטחת איכות השירות.\""
        ],
        'Cultural impact': [
            "\"ההשפעה התרבותית של עיצוב המלון וסגנון השירות יכולה לייחד אותו באופן משמעותי בשוק ולמשוך פלחי לקוחות ספציפיים.\""
        ],
        'LOCATION': [
            "\"מיקום המלון הוא גורם עיקרי בהחלטות ההזמנה של לקוחות, ומשפיע על נוחות, נגישות וחווית הנסיעה הכוללת.\""
        ],
        'PERSONAL TOUCH': [
            "\"מתן יחס אישי בשירות, כמו המלצות מותאמות אישית או זכירת העדפות של אורח, יכול לבנות נאמנות חזקה של הלקוחות.\""
        ]
    };

    function showSection(index) {
        if (index < 0 || index >= sectionIds.length) {
            console.error("Invalid section index");
            return;
        }
        sectionElements.forEach(section => section.classList.remove('active'));
        sectionElements[index].classList.add('active');
        currentSectionIndex = index;
        updateProgress();
    }

    function updateProgress() {
        if (currentSectionIndex <= 1) {
            progressFill.style.width = '0%';
            if (sectionCounter) {
                sectionCounter.textContent = '';
            }
            return;
        }
        const completedSections = currentSectionIndex - 1;
        const progress = (completedSections / totalSections) * 100;
        progressFill.style.width = `${progress}%`;
        const currentPart = currentSectionIndex - 1;
        sectionCounter.textContent = `חלק ${currentPart} מתוך ${totalSections}`;
    }

    function checkSectionCompletion(sectionId) {
        let isComplete = false;
        let continueBtn = document.querySelector(`#${sectionId} .continue-btn`);
        if (!continueBtn) return;

        switch (sectionId) {
            case 'demographics-section':
                const age = document.getElementById('age').value;
                const gender = document.querySelector('input[name="gender"]:checked');
                const education = document.getElementById('education').value;
                const position = document.getElementById('position').value;
                isComplete = age && gender && education && position && position.length >= 2;
                break;
            case 'success-metrics-section':
            case 'management-section':
            case 'additional-questions-section':
            case 'sustainability-section':
                const questions = document.querySelectorAll(`#${sectionId} .question-card`);
                isComplete = Array.from(questions).every(isQuestionAnswered);
                break;
            case 'final-section':
                const sliders = document.querySelectorAll('#final-section input[type="number"]');
                const sum = Array.from(sliders).reduce((total, el) => total + parseInt(el.value || 0), 0);
                isComplete = sum === 100;
                break;
        }

        continueBtn.disabled = !isComplete;
        continueBtn.classList.toggle('ready', isComplete);
    }

    function isQuestionAnswered(questionCard) {
        const radios = questionCard.querySelectorAll('input[type="radio"]');
        return Array.from(radios).some(radio => radio.checked);
    }

    function generateRecommendations(sortedByPriority) {
        const recommendationsHtml = [];
        const addedRecommendations = new Set();
        const categoryNameToRecsDataKey = {
            'שביעות רצון לקוחות': 'Satisfaction',
            'איכות שירות': 'Satisfaction', // The quotes for Satisfaction and Service are similar
            'עיצוב ויופי': 'Design',
            'תמורה למחיר': 'Price',
            'ניהול יעיל': 'Management',
            'הכשרת עובדים': 'Management', // Training is a management function
            'תקשורת פנים ארגונית': 'Management', // Internal communication is a management function
            'קיימות ואיכות סביבה': 'Sustainability',
            'תחזוקת מתקנים': 'Design' // Maintenance is tied to design/aesthetics
        };

        const topPriorities = sortedByPriority.filter(p => p.priority > 0).slice(0, 3);

        if (topPriorities.length === 0) {
            return `
                <p>לא נמצאו תחומים לטיפול מיידי בהתבסס על הנתונים שהוזנו.</p>
                <p><strong>המלצה כללית:</strong> יש להמשיך לנטר את שביעות רצון הלקוחות ולחפש הזדמנויות לחדשנות בתחום השירות והתחזוקה.</p>
            `;
        }

        topPriorities.forEach(priorityItem => {
            const categoryKey = categoryNameToRecsDataKey[priorityItem.name];
            if (categoryKey && recommendationsData[categoryKey]) {
                recommendationsData[categoryKey].forEach(rec => {
                    if (!addedRecommendations.has(rec)) {
                        recommendationsHtml.push(`<li>${rec}</li>`);
                        addedRecommendations.add(rec);
                    }
                });
            }
        });

        if (recommendationsHtml.length === 0) {
            return `
                <p>לא נמצאו המלצות ספציפיות עבור תחומי השיפור שסומנו. ייתכן שיש צורך בייעוץ מומחה כדי לגבש תוכנית פעולה מותאמת אישית.</p>
            `;
        }

        return `
            <p>הנה כמה המלצות לשיפור, בהתבסס על המחקרים שסומנו בתחומים שדורשים טיפול:</p>
            <ul class="recommendations-list">
                ${recommendationsHtml.join('')}
            </ul>
        `;
    }

    /**
     * מחשב ומציג את התוצאות הסופיות על פי הנוסחה מה-PDF.
     */
    function displayResults() {
        const resultsContent = document.getElementById('results-content');
        resultsContent.innerHTML = '<h2>מחשב את התוצאות...</h2>';

        // הגדרת משקולות הגורמים (Wi) בהתבסס על ה-PDF.
        // נוצר מיפוי בין שאלות ה-HTML לגורמים ב-PDF.
        const factorWeights = {
            // גורמים חיוביים
            'service_perception': {
                weight: 0.153,
                type: 'positive'
            }, // General Service
            'customer_service_perception': {
                weight: 0.177,
                type: 'positive'
            }, // Location (מפרש כמידת האטרקטיביות)
            'guest_room_cleanliness': {
                weight: 0.238,
                type: 'positive'
            }, // Food Quality (מפרש כאיכות חוויה כללית)
            'online_booking_satisfaction': {
                weight: 0.065,
                type: 'positive'
            }, // Convenience
            // גורמים שליליים
            'staff_adaptation': {
                weight: 0.136,
                type: 'negative'
            }, // Service-Waiting Time
            'facility_maintenance': {
                weight: 0.055,
                type: 'negative'
            }, // Conditions-Broken Staff
            'staff_professionalism': {
                weight: 0.070,
                type: 'negative'
            }, // Service-Courtesy
        };

        // שלב 1 ו-3: איסוף תשובות וחישוב ציון משוקלל מהשאלות (QS)
        let QS = 0;
        let totalWeight = 0;
        const allQuestions = document.querySelectorAll('.question-card');
        const userAnswers = {};

        allQuestions.forEach(card => {
            const questionId = card.dataset.question;
            const checkedRadio = card.querySelector('input[type="radio"]:checked');
            if (checkedRadio) {
                userAnswers[questionId] = parseInt(checkedRadio.value);
            }
        });

        for (const questionId in factorWeights) {
            if (userAnswers.hasOwnProperty(questionId)) {
                const Xi = userAnswers[questionId];
                const factor = factorWeights[questionId];
                const Wi = factor.weight;

                let adjusted_score;
                if (factor.type === 'positive') {
                    adjusted_score = Xi * Wi;
                } else { // 'negative'
                    adjusted_score = (8 - Xi) * Math.abs(Wi);
                }
                QS += adjusted_score;
                totalWeight += Math.abs(Wi);
            }
        }

        const PS = 0;

        // שלב 4: נרמול סופי
        let HPS = 0;
        if (totalWeight > 0) {
            HPS = ((QS + PS) / totalWeight) * 1.43;
        }

        HPS = Math.max(1, Math.min(10, HPS));
        const finalScore = HPS.toFixed(1);

        // קבלת סיווג הציון
        function getScoreClassification(score) {
            if (score >= 9.0) return {
                classification: "מצוין",
                description: "מלון מוביל בתעשייה"
            };
            if (score >= 8.0) return {
                classification: "טוב מאוד",
                description: "מעל הממוצע בתעשייה"
            };
            if (score >= 7.0) return {
                classification: "טוב",
                description: "בממוצע התעשייה"
            };
            if (score >= 6.0) return {
                classification: "בינוני",
                description: "מתחת לממוצע"
            };
            return {
                classification: "זקוק לשיפור",
                description: "דרוש שיפור מיידי"
            };
        }

        const scoreInfo = getScoreClassification(finalScore);

        // --- ניתוח חדש: חוזקות, חולשות וסדר עדיפויות ---

        const categoryMapping = {
            'customer-satisfaction': {
                name: 'שביעות רצון לקוחות',
                questions: ['customer_service_perception', 'customer_return_rate', 'online_reputation', 'online_booking_satisfaction']
            },
            'service-quality': {
                name: 'איכות שירות',
                questions: ['service_perception', 'staff_adaptation', 'staff_professionalism', 'guest_complaint_handling', 'staff_problem_solving']
            },
            'design-aesthetics': {
                name: 'עיצוב ויופי',
                questions: ['room_design_satisfaction', 'facility_aesthetics']
            },
            'price-value': {
                name: 'תמורה למחיר',
                questions: ['value_for_money', 'price_competitiveness']
            },
            'management-efficiency': {
                name: 'ניהול יעיל',
                questions: ['management_vision', 'leadership_support', 'management_decision_making', 'management_transparency']
            },
            'staff-training': {
                name: 'הכשרת עובדים',
                questions: ['training_quality', 'training_relevance', 'staff_knowledge']
            },
            'internal-communication': {
                name: 'תקשורת פנים ארגונית',
                questions: ['employee_communication', 'team_cooperation', 'internal_communication_channels', 'management_communication']
            },
            'sustainability': {
                name: 'קיימות ואיכות סביבה',
                questions: ['water_management', 'energy_efficiency', 'waste_management']
            },
            'maintenance': {
                name: 'תחזוקת מתקנים',
                questions: ['facility_maintenance', 'guest_room_cleanliness']
            }
        };

        const importanceScores = {};
        document.querySelectorAll('#final-section .slider-item input').forEach(slider => {
            const categoryId = slider.id.replace('slider-', '');
            importanceScores[categoryId] = parseInt(slider.value) || 0;
        });

        const categoryAnalyses = Object.keys(categoryMapping).map(key => {
            const category = categoryMapping[key];
            const scores = category.questions.map(qId => userAnswers[qId]).filter(score => score !== undefined);
            const performance = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
            const importance = importanceScores[key] || 0;

            return {
                id: key,
                name: category.name,
                performance: performance,
                importance: importance,
                priority: importance * (8 - performance) // ציון גבוה יותר = עדיפות גבוהה יותר
            };
        });

        const sortedByPerformance = [...categoryAnalyses].sort((a, b) => b.performance - a.performance);
        const strengths = sortedByPerformance.slice(0, 3).filter(c => c.performance > 5.0 && c.importance > 0);
        const weaknesses = sortedByPerformance.slice(-3).reverse().filter(c => c.performance < 4.5 && c.importance > 0);
        const sortedByPriority = [...categoryAnalyses].filter(c => c.importance > 0).sort((a, b) => b.priority - a.priority);

        // קריאה לפונקציה החדשה ליצירת ההמלצות
        const dynamicRecommendationsHTML = generateRecommendations(sortedByPriority);

        // --- בניית ה-HTML של דוח התוצאות המעודכן ---

        let newResultsHTML = `
            <div class="result-block fade-in">
                <h2>ציון ביצועי המלון (HPS)</h2>
                <div class="result-score">${finalScore}</div>
                <h3>${scoreInfo.classification}</h3>
                <p>${scoreInfo.description}</p>
            </div>
            
            <div class="result-block fade-in" style="animation-delay: 0.2s;">
                <h2>ניתוח מעמיק</h2>
                <div class="strengths-weaknesses-grid">
                    <div class="strengths-section">
                        <h4><i class="fas fa-thumbs-up"></i> חוזקות מרכזיות</h4>
                        <ul class="results-list strengths-list">
                            ${strengths.length > 0 ? strengths.map(s => `<li><strong>${s.name}:</strong> ציון ביצועים ${s.performance.toFixed(1)}/7</li>`).join('') : '<li>לא נמצאו חוזקות בולטות.</li>'}
                        </ul>
                    </div>
                    <div class="weaknesses-section">
                        <h4><i class="fas fa-thumbs-down"></i> חולשות לטיפול</h4>
                        <ul class="results-list weaknesses-list">
                             ${weaknesses.length > 0 ? weaknesses.map(w => `<li><strong>${w.name}:</strong> ציון ביצועים ${w.performance.toFixed(1)}/7</li>`).join('') : '<li>כל הכבוד, לא נמצאו חולשות בולטות!</li>'}
                        </ul>
                    </div>
                </div>
            </div>

            <div class="result-block fade-in" style="animation-delay: 0.4s;">
                <h2>סדר עדיפויות לשיפור</h2>
                <p>הרשימה הבאה מציגה את הנושאים הדחופים ביותר לטיפול, בהתבסס על שקלול החשיבות שהגדרת והביצועים בפועל.</p>
                <ol class="priority-list">
                    ${sortedByPriority.map(p => `
                        <li>
                            <div class="priority-item">
                                <span class="priority-name">${p.name}</span>
                                <div class="priority-details">
                                    <span>חשיבות: ${p.importance}/100</span>
                                    <span>ביצועים: ${p.performance.toFixed(1)}/7</span>
                                </div>
                            </div>
                        </li>
                    `).join('')}
                </ol>
            </div>
            
             <div class="result-block fade-in" style="animation-delay: 0.6s;">
                <h2>אודות החישוב</h2>
                <p>הציון חושב על בסיס תשובותיך לשאלות מפתח, בהתאם למודל סטטיסטי שפותח במחקר אקדמי. המודל מבוסס על ניתוח רגרסיה של 1,296 ביקורות מלונות.</p>
                <p class="disclaimer" style="margin-top: 15px;"><strong>מגבלות:</strong> הציון מבוסס על מספר מצומצם של גורמים מהמודל המלא, עקב היעדר נתונים מסוימים בנוסחה שסופקה. הוא מהווה אינדיקציה כללית בלבד.</p>
            </div>
            <div class="result-block fade-in" style="animation-delay: 0.8s;">
                <h2>המלצות לשיפור</h2>
                ${dynamicRecommendationsHTML}
             </div>
        `;
        resultsContent.innerHTML = newResultsHTML;
    }


    function setupEventListeners() {
        const startBtn = document.getElementById('start-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => showSection(1));
        }

        continueButtons.forEach(btn => {
            btn.addEventListener('click', (event) => {
                const nextSectionId = event.target.closest('.nav-btn').dataset.nextSection;
                const nextSectionIndex = sectionIds.indexOf(nextSectionId);
                if (nextSectionIndex !== -1) {
                    showSection(nextSectionIndex);
                    if (nextSectionId === 'results-section') {
                        displayResults();
                    }
                }
            });
        });

        backButtons.forEach(btn => {
            btn.addEventListener('click', (event) => {
                const backToSectionId = event.target.closest('.back-btn').dataset.backTo;
                const backToSectionIndex = sectionIds.indexOf(backToSectionId);
                if (backToSectionIndex !== -1) {
                    showSection(backToSectionIndex);
                }
            });
        });

        const questionSections = document.querySelectorAll('#success-metrics-section, #management-section, #additional-questions-section, #sustainability-section');
        questionSections.forEach(section => {
            section.addEventListener('change', (event) => {
                const questionCard = event.target.closest('.question-card');
                if (questionCard) {
                    questionCard.classList.add('answered');
                }
                checkSectionCompletion(section.id)
            });
        });

        const demographicsSection = document.getElementById('demographics-section');
        if (demographicsSection) {
            demographicsSection.addEventListener('input', () => checkSectionCompletion('demographics-section'));
        }

        const finalSection = document.getElementById('final-section');
        if (finalSection) {
            const sliders = finalSection.querySelectorAll('input[type="number"]');
            const totalScoreValue = document.getElementById('total-score-value');
            const alertMessage = document.getElementById('alert-message');

            sliders.forEach(slider => {
                slider.addEventListener('input', () => {
                    let sum = 0;
                    sliders.forEach(s => {
                        let val = parseInt(s.value);
                        if (isNaN(val) || val < 0) {
                            val = 0;
                            s.value = 0;
                        }
                        sum += val;
                    });

                    totalScoreValue.textContent = sum;

                    if (sum !== 100) {
                        alertMessage.classList.add('visible');
                        totalScoreValue.classList.add('error');
                    } else {
                        alertMessage.classList.remove('visible');
                        totalScoreValue.classList.remove('error');
                    }
                    checkSectionCompletion('final-section');
                });
            });
        }
    }

    showSection(0);
    setupEventListeners();
});