document.addEventListener("DOMContentLoaded", () => {
  const sectionIds = [
    "home-section",
    "demographics-section",
    "success-metrics-section",
    "management-section",
    "additional-questions-section",
    "sustainability-section",
    "final-section",
    "results-section",
  ];

  let currentSectionIndex = 0;
  const totalSections = sectionIds.length - 3;

  const sectionElements = sectionIds.map((id) => document.getElementById(id));
  const progressFill = document.querySelector(".progress-fill");
  const sectionCounter = document.querySelector(".section-counter");
  const continueButtons = document.querySelectorAll(".continue-btn");
  const backButtons = document.querySelectorAll(".back-btn");

  // אובייקט המכיל את ההמלצות המתורגמות
  const recommendationsData = {
    Management: [
      '"טיפוח שירות לקוחות איכותי בתקופות משבר: תפקידם של מנהלים בשפה מדוברת, מעורבות עובדים וחוסן עובדים."',
      '"יש לכמת את השפעת ניהול הביקורות, ובכך לאפשר למנהלים להחליט האם ובאיזו מידה יש צורך לעסוק בניהול ביקורות." ',
      '"מנהלים שמגיבים בהצלחה להערות בפלטפורמות אלקטרוניות יכולים להפוך לקוח לא מרוצה ללקוח נאמן..." ',
      '"המחקר מדגיש כי ניהול יעיל של צוותים ומתן אוטונומיה יכולים לשפר את המוטיבציה והפרודוקטיביות." ',
    ],
    Satisfaction: [
      '"שביעות רצון הלקוחות מייצגת את רמת שביעות הרצון הכוללת של הלקוחות מהשירותים הניתנים." ',
      '"יכולת המלון לטפל ולפתור תלונות של לקוחות משפיעה ישירות על שביעות הרצון והנאמנות העתידית."',
      '"ביקורות צרכנים מקוונות הן מרכיב חדש בתמהיל התקשורת השיווקית." ',
      '"טקסט תגובה ארוך יותר נתפס באופן חיובי על ידי צרכנים, מכיוון שהוא מאפשר התייחסות מקיפה יותר לנושאים, מה שיכול לשפר את דירוגי המלון." (Zhang et al., 2020, p. 9)',
      '"זמן תגובה מהיר יותר קשור לשביעות רצון גבוהה יותר של הצרכן." ',
    ],
    Price: [
      '"המוכר ממקסם את רווחיו על ידי קביעת המחיר שלו." ',
      '"אסטרטגיית התוכן והתמחור האופטימלית של המוכר היא הצעת מידע מלא." ',
      '"המחיר מזוהה כאחד הנושאים החשובים ביותר בביקורות צרכנים." ',
    ],
    Sustainability: [
      '"שילוב קיימות בפעילות המלון משפר את תדמית המותג ומושך לקוחות מודעים לסביבה."',
      '"המחקר מדגיש כי תפיסה חיובית של תיירים כלפי יוזמות סביבתיות יכולה להשפיע באופן משמעותי על בחירת המלון ושביעות רצונם."',
    ],
    Design: [
      '"עיצוב מלון נעים מבחינה ויזואלית ומתוחזק היטב יכול לשפר באופן משמעותי את חווית האורח ולהשפיע על שביעות הרצון הכוללת שלו ועל רצונו לחזור."',
      '"עיצוב חללים ציבוריים, כגון הלובי והמסעדות, משמש כמרכיב מכריע ביצירת רושם ראשוני חיובי ובעיצוב תפיסת האורח לגבי המותג והאיכות של המלון."',
    ],
    Availability: [
      '"הזמינות של שירותים ומענה מהיר מצד הצוות הם גורמים מכריעים בשביעות רצון האורחים."',
    ],
    "Average booking period": [
      '"ניתוח תקופות ההזמנה הממוצעות יכול לספק תובנות לגבי דפוסי הביקוש ולסייע באופטימיזציה של אסטרטגיות תמחור ושיווק."',
    ],
    Capacity: [
      '"אופטימיזציה של קיבולת המלון היא חיונית למקסום ההכנסות ולהבטחת איכות השירות."',
    ],
    "Cultural impact": [
      '"ההשפעה התרבותית של עיצוב המלון וסגנון השירות יכולה לייחד אותו באופן משמעותי בשוק ולמשוך פלחי לקוחות ספציפיים."',
    ],
    LOCATION: [
      '"מיקום המלון הוא גורם עיקרי בהחלטות ההזמנה של לקוחות, ומשפיע על נוחות, נגישות וחווית הנסיעה הכוללת."',
    ],
    "PERSONAL TOUCH": [
      '"מתן יחס אישי בשירות, כמו המלצות מותאמות אישית או זכירת העדפות של אורח, יכול לבנות נאמנות חזקה של הלקוחות."',
    ],
  };

  function showSection(index) {
    if (index < 0 || index >= sectionIds.length) {
      console.error("Invalid section index");
      return;
    }
    sectionElements.forEach((section) => section.classList.remove("active"));
    sectionElements[index].classList.add("active");
    currentSectionIndex = index;
    updateProgress();

    // Update total questions counter for question sections
    const sectionId = sectionIds[index];
    if (
      [
        "success-metrics-section",
        "management-section",
        "additional-questions-section",
        "sustainability-section",
      ].includes(sectionId)
    ) {
      updateTotalQuestionsCounter();
    }
  }

  function updateProgress() {
    if (currentSectionIndex <= 1) {
      progressFill.style.width = "0%";
      if (sectionCounter) {
        sectionCounter.textContent = "";
      }
      return;
    }
    const completedSections = currentSectionIndex - 1;
    const progress = (completedSections / totalSections) * 100;
    progressFill.style.width = `${progress}%`;
    const currentPart = currentSectionIndex - 1;
    sectionCounter.textContent = `חלק ${currentPart} מתוך ${totalSections}`;
  }

  function updateTotalQuestionsCounter() {
    const counters = document.querySelectorAll("#total-questions-counter");
    if (counters.length === 0) return;

    const allQuestions = document.querySelectorAll(".question-card");
    const allAnsweredQuestions =
      Array.from(allQuestions).filter(isQuestionAnswered);

    const counterText = `${allAnsweredQuestions.length} מתוך ${allQuestions.length} שאלות נענו בסך הכל`;
    counters.forEach((counter) => {
      counter.textContent = counterText;
    });
  }

  function checkSectionCompletion(sectionId) {
    let isComplete = false;
    let continueBtn = document.querySelector(`#${sectionId} .continue-btn`);
    if (!continueBtn) return;

    switch (sectionId) {
      case "demographics-section":
        const age = document.getElementById("age").value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const education = document.getElementById("education").value;
        const position = document.getElementById("position").value;
        isComplete =
          age && gender && education && position && position.length >= 2;
        break;
      case "success-metrics-section":
      case "management-section":
      case "additional-questions-section":
      case "sustainability-section":
        const questions = document.querySelectorAll(
          `#${sectionId} .question-card`
        );
        isComplete = Array.from(questions).every(isQuestionAnswered);
        updateTotalQuestionsCounter();
        break;
      case "final-section":
        const sliders = document.querySelectorAll(
          '#final-section input[type="range"]'
        );
        const sum = Array.from(sliders).reduce(
          (total, el) => total + parseInt(el.value || 0),
          0
        );
        isComplete = sum === 100;
        break;
    }

    continueBtn.disabled = !isComplete;
    continueBtn.classList.toggle("ready", isComplete);
  }

  function isQuestionAnswered(questionCard) {
    const radios = questionCard.querySelectorAll('input[type="radio"]');
    return Array.from(radios).some((radio) => radio.checked);
  }

  function generateRecommendations(sortedByPriority) {
    const recommendationsHtml = [];
    const addedRecommendations = new Set();
    const categoryNameToRecsDataKey = {
      "שביעות רצון לקוחות": "Satisfaction",
      "איכות שירות": "Satisfaction", // The quotes for Satisfaction and Service are similar
      "עיצוב ויופי": "Design",
      "תמורה למחיר": "Price",
      "ניהול יעיל": "Management",
      "הכשרת עובדים": "Management", // Training is a management function
      "תקשורת פנים ארגונית": "Management", // Internal communication is a management function
      "קיימות ואיכות סביבה": "Sustainability",
      "תחזוקת מתקנים": "Design", // Maintenance is tied to design/aesthetics
    };

    const topPriorities = sortedByPriority
      .filter((p) => p.priority > 0)
      .slice(0, 3);

    if (topPriorities.length === 0) {
      return `
                <p>לא נמצאו תחומים לטיפול מיידי בהתבסס על הנתונים שהוזנו.</p>
                <p><strong>המלצה כללית:</strong> יש להמשיך לנטר את שביעות רצון הלקוחות ולחפש הזדמנויות לחדשנות בתחום השירות והתחזוקה.</p>
            `;
    }

    topPriorities.forEach((priorityItem) => {
      const categoryKey = categoryNameToRecsDataKey[priorityItem.name];
      if (categoryKey && recommendationsData[categoryKey]) {
        recommendationsData[categoryKey].forEach((rec) => {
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
                ${recommendationsHtml.join("")}
            </ul>
        `;
  }

  /**
   * מחשב ומציג את התוצאות הסופיות על פי הנוסחה מה-PDF.
   */
  function displayResults() {
    const resultsContent = document.getElementById("results-content");
    resultsContent.innerHTML = "<h2>מחשב את התוצאות...</h2>";

    // איסוף תשובות המשתמש
    const allQuestions = document.querySelectorAll(".question-card");
    const userAnswers = {};

    allQuestions.forEach((card) => {
      const questionId = card.dataset.question;
      const checkedRadio = card.querySelector('input[type="radio"]:checked');
      if (checkedRadio) {
        userAnswers[questionId] = parseInt(checkedRadio.value);
      }
    });

    // Step 1: Normalize each question score (1-7 scale to 0-1)
    const normalizedScores = {};
    for (const questionId in userAnswers) {
      normalizedScores[questionId] = (userAnswers[questionId] - 1) / 6;
    }

    // Step 2: Apply weights and calculate weighted scores
    const weightedScores = {
      Food: (normalizedScores['local_food_impact'] || 0) * 0.238,
      Location: ((normalizedScores['local_community_engagement'] || 0) + 
                (normalizedScores['local_design_impact'] || 0) + 
                (normalizedScores['culture_preservation_recognition'] || 0)) / 3 * 0.177,
      General_Service: ((normalizedScores['customer_needs_response'] || 0) + 
                       (normalizedScores['customer_service_perception'] || 0) + 
                       (normalizedScores['guest_complaint_handling'] || 0) + 
                       (normalizedScores['service_quality_impact'] || 0) + 
                       (normalizedScores['service_level_perception'] || 0) + 
                       (normalizedScores['customer_staff_service'] || 0) + 
                       (normalizedScores['online_booking_satisfaction'] || 0)) / 7 * 0.153,
      Waiting_Time: ((normalizedScores['customer_fast_service'] || 0) + 
                    (normalizedScores['customer_late_service'] || 0)) / 2 * (-0.136),
      Price: ((normalizedScores['value_for_money_guests'] || 0) + 
             (normalizedScores['price_competitiveness'] || 0)) / 2 * 0.150,
      Design: ((normalizedScores['room_design_impact'] || 0) + 
              (normalizedScores['facility_aesthetics'] || 0) + 
              (normalizedScores['public_spaces_design'] || 0) + 
              (normalizedScores['smart_design_appreciation'] || 0) + 
              (normalizedScores['furniture_layout_comfort'] || 0)) / 5 * 0.120,
      Management: ((normalizedScores['management_transparency'] || 0) + 
                  (normalizedScores['management_communication'] || 0) + 
                  (normalizedScores['management_decision_making'] || 0) + 
                  (normalizedScores['customer_feedback_process'] || 0) + 
                  (normalizedScores['customer_feedback_process_employees'] || 0) + 
                  (normalizedScores['team_cooperation'] || 0) + 
                  (normalizedScores['training_quality'] || 0) + 
                  (normalizedScores['training_relevance'] || 0) + 
                  (normalizedScores['leadership_emploee'] || 0) + 
                  (normalizedScores['management_guests'] || 0) + 
                  (normalizedScores['leadership_support'] || 0)) / 11 * 0.110,
      Sustainability: ((normalizedScores['waste_management'] || 0) + 
                      (normalizedScores['eco_friendly_products'] || 0) + 
                      (normalizedScores['sustainability_impression'] || 0)) / 3 * 0.100
    };

    // Step 3: Sum weighted scores
    const sumWeightedScores = Object.values(weightedScores).reduce((sum, score) => sum + score, 0);

    // Debug: Log calculation steps
    console.log('=== DEBUG CALCULATION ===');
    console.log('Sum of Weighted Scores:', sumWeightedScores);
    
    // Final HPS calculation
    let normalizedPosition = sumWeightedScores / 0.912; // 0.912 is max possible
    console.log('Normalized position (0-1):', normalizedPosition);
    
    let HPS = 1 + (normalizedPosition * normalizedPosition * 9);
    console.log('HPS after quadratic scaling:', HPS);
    
    HPS = Math.max(1, Math.min(10, HPS));
    console.log('Final HPS:', HPS);
    
    const finalScore = HPS.toFixed(1);
    console.log('Final Score:', finalScore);
    console.log('========================');

    // קבלת סיווג הציון
    function getScoreClassification(score) {
      if (score >= 9.0)
        return {
          classification: "מצוין",
          description: "מלון מוביל בתעשייה",
        };
      if (score >= 8.0)
        return {
          classification: "טוב מאוד",
          description: "מעל הממוצע בתעשייה",
        };
      if (score >= 7.0)
        return {
          classification: "טוב",
          description: "בממוצע התעשייה",
        };
      if (score >= 6.0)
        return {
          classification: "בינוני",
          description: "מתחת לממוצע",
        };
      return {
        classification: "זקוק לשיפור",
        description: "דרוש שיפור מיידי",
      };
    }

    const scoreInfo = getScoreClassification(finalScore);

    // שמירת נתוני הסקר בשרת
    saveToServer(userAnswers, normalizedScores, finalScore, scoreInfo);

    // הצגת כפתורי שמירה וטעינה
    document.getElementById('save-json-btn').style.display = 'inline-block';
    document.getElementById('export-pdf-btn').style.display = 'inline-block';

    // --- ניתוח חדש: חוזקות, חולשות וסדר עדיפויות ---

    const categoryMapping = {
      "customer-satisfaction": {
        name: "שביעות רצון לקוחות",
        questions: [
          "customer_needs_response",
          "customer_service_perception",
          "customer_fast_service",
          "online_booking_satisfaction",
        ],
      },
      "service-quality": {
        name: "איכות שירות",
        questions: [
          "service_quality_impact",
          "service_level_perception",
          "guest_complaint_handling",
          "customer_staff_service",
          "customer_late_service",
        ],
      },
      "design-aesthetics": {
        name: "עיצוב ויופי",
        questions: [
          "room_design_impact",
          "facility_aesthetics",
          "room_design_satisfaction",
          "facility_aesthetics_conmetics",
          "innovation_encouragement",
          "public_spaces_design",
          "smart_design_appreciation",
          "furniture_layout_comfort",
          "local_design_impact",
        ],
      },
      "price-value": {
        name: "תמורה למחיר",
        questions: [
          "value_for_money",
          "price_competitiveness",
          "value_for_money_guests",
          "price_competitiveness_additional",
        ],
      },
      "management-efficiency": {
        name: "ניהול יעיל",
        questions: [
          "management_transparency",
          "management_communication",
          "management_decision_making",
          "customer_feedback_process",
          "customer_feedback_process_employees",
          "team_cooperation",
          "leadership_emploee",
          "management_guests",
          "leadership_support",
        ],
      },
      "staff-training": {
        name: "הכשרת עובדים",
        questions: ["training_quality", "training_relevance"],
      },
      "technology-communication": {
        name: "טכנולוגיה ותקשורת",
        questions: [
          "online_presence_social_media",
          "face_to_face_vs_digital",
          "automation_impact",
          "marketing_campaigns",
          "online_presence_social_media_additional",
        ],
      },
      sustainability: {
        name: "קיימות ואיכות סביבה",
        questions: [
          "facility_maintenance",
          "water_management",
          "energy_efficiency",
          "waste_management",
          "eco_friendly_products",
          "sustainability_impression",
          "facility_maintenance_sustainability",
          "waste_management_sustainability",
        ],
      },
      "cultural-local": {
        name: "תרבות וקהילה מקומית",
        questions: [
          "local_community_engagement",
          "local_food_impact",
          "culture_preservation_recognition",
          "local_community_engagement_additional",
        ],
      },
    };

    const importanceScores = {};
    document
      .querySelectorAll("#final-section .slider-item input")
      .forEach((slider) => {
        const categoryId = slider.id.replace("slider-", "");
        importanceScores[categoryId] = parseInt(slider.value) || 0;
      });

    const categoryAnalyses = Object.keys(categoryMapping).map((key) => {
      const category = categoryMapping[key];
      const scores = category.questions
        .map((qId) => userAnswers[qId])
        .filter((score) => score !== undefined);
      const performance =
        scores.length > 0
          ? scores.reduce((a, b) => a + b, 0) / scores.length
          : 0;
      const importance = importanceScores[key] || 0;

      return {
        id: key,
        name: category.name,
        performance: performance,
        importance: importance,
        priority: importance * (8 - performance), // ציון גבוה יותר = עדיפות גבוהה יותר
      };
    });

    const sortedByPerformance = [...categoryAnalyses].sort(
      (a, b) => b.performance - a.performance
    );
    const strengths = sortedByPerformance
      .slice(0, 3)
      .filter((c) => c.performance > 5.0 && c.importance > 0);
    const weaknesses = sortedByPerformance
      .slice(-3)
      .reverse()
      .filter((c) => c.performance < 4.5 && c.importance > 0);
    const sortedByPriority = [...categoryAnalyses]
      .filter((c) => c.importance > 0)
      .sort((a, b) => b.priority - a.priority);

    // קריאה לפונקציה החדשה ליצירת ההמלצות
    const dynamicRecommendationsHTML = finalScore >= 10 ? 
      `<p>מזל טוב! הציון שלך מושלם (${finalScore}) - אין צורך בהמלצות לשיפור.</p>` :
      generateRecommendations(sortedByPriority);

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
                            ${
                              strengths.length > 0
                                ? strengths
                                    .map(
                                      (s) =>
                                        `<li><strong>${
                                          s.name
                                        }:</strong> ציון ביצועים ${s.performance.toFixed(
                                          1
                                        )}/7</li>`
                                    )
                                    .join("")
                                : "<li>לא נמצאו חוזקות בולטות.</li>"
                            }
                        </ul>
                    </div>
                    <div class="weaknesses-section">
                        <h4><i class="fas fa-thumbs-down"></i> חולשות לטיפול</h4>
                        <ul class="results-list weaknesses-list">
                            ${
                              weaknesses.length > 0
                                ? weaknesses
                                    .map(
                                      (w) =>
                                        `<li><strong>${
                                          w.name
                                        }:</strong> ציון ביצועים ${w.performance.toFixed(
                                          1
                                        )}/7</li>`
                                    )
                                    .join("")
                                : "<li>כל הכבוד, לא נמצאו חולשות בולטות!</li>"
                            }
                        </ul>
                    </div>
                </div>
            </div>

            <div class="result-block fade-in" style="animation-delay: 0.4s;">
                <h2>סדר עדיפויות לשיפור</h2>
                <p>הרשימה הבאה מציגה את הנושאים הדחופים ביותר לטיפול, בהתבסס על שקלול החשיבות שהגדרת והביצועים בפועל.</p>
                <ol class="priority-list">
                    ${sortedByPriority
                      .map(
                        (p) => `
                        <li>
                            <div class="priority-item">
                                <span class="priority-name">${p.name}</span>
                                <div class="priority-details">
                                    <span>חשיבות: ${p.importance}/100</span>
                                    <span>ביצועים: ${p.performance.toFixed(
                                      1
                                    )}/7</span>
                                </div>
                            </div>
                        </li>
                    `
                      )
                      .join("")}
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

    // Show export PDF button
    const exportBtn = document.getElementById("export-pdf-btn");
    if (exportBtn) {
      exportBtn.style.display = "inline-flex";
    }
  }

  function debugFillAnswers() {
    debugFillAnswersWithValue(7);
  }

  function debugFillAnswersWithValue(value) {
    const allCards = document.querySelectorAll(".question-card");
    console.log(`Total question cards found: ${allCards.length}, filling with value: ${value}`);

    allCards.forEach((card) => {
      const questionId = card.dataset.question;
      const radio = card.querySelector(`input[type="radio"][value="${value}"]`);
      if (radio) {
        radio.checked = true;
        card.classList.add("answered");
      } else {
        console.log(`Missing radio button for question: ${questionId}, value: ${value}`);
      }
    });

    // Update section completion status
    [
      "success-metrics-section",
      "management-section",
      "additional-questions-section",
      "sustainability-section",
    ].forEach((sectionId) => {
      checkSectionCompletion(sectionId);
    });

    updateTotalQuestionsCounter();
  }

  function setupEventListeners() {
    const startBtn = document.getElementById("start-btn");
    if (startBtn) {
      startBtn.addEventListener("click", () => showSection(1));
    }

    const debugBtn = document.getElementById("debug-btn");
    if (debugBtn) {
      debugBtn.addEventListener("click", debugFillAnswers);
    }

    const debugBtn4 = document.getElementById("debug-btn-4");
    if (debugBtn4) {
      debugBtn4.addEventListener("click", () => debugFillAnswersWithValue(4));
    }

    const debugBtn2 = document.getElementById("debug-btn-2");
    if (debugBtn2) {
      debugBtn2.addEventListener("click", () => debugFillAnswersWithValue(2));
    }

    continueButtons.forEach((btn) => {
      btn.addEventListener("click", (event) => {
        const nextSectionId =
          event.target.closest(".nav-btn").dataset.nextSection;
        const nextSectionIndex = sectionIds.indexOf(nextSectionId);
        if (nextSectionIndex !== -1) {
          showSection(nextSectionIndex);
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (nextSectionId === "results-section") {
            displayResults();
          }
        }
      });
    });

    backButtons.forEach((btn) => {
      btn.addEventListener("click", (event) => {
        const backToSectionId =
          event.target.closest(".back-btn").dataset.backTo;
        const backToSectionIndex = sectionIds.indexOf(backToSectionId);
        if (backToSectionIndex !== -1) {
          showSection(backToSectionIndex);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    const questionSections = document.querySelectorAll(
      "#success-metrics-section, #management-section, #additional-questions-section, #sustainability-section"
    );
    questionSections.forEach((section) => {
      section.addEventListener("change", (event) => {
        const questionCard = event.target.closest(".question-card");
        if (questionCard) {
          questionCard.classList.add("answered");
        }
        checkSectionCompletion(section.id);
      });
    });

    const demographicsSection = document.getElementById("demographics-section");
    if (demographicsSection) {
      demographicsSection.addEventListener("input", () =>
        checkSectionCompletion("demographics-section")
      );
    }

    // Age input validation
    const ageInput = document.getElementById("age");
    if (ageInput) {
      ageInput.addEventListener("input", (e) => {
        let value = parseInt(e.target.value);
        if (value > 120) {
          e.target.value = 120;
        }
        if (value < 18 && e.target.value !== "") {
          e.target.value = 18;
        }
      });
    }

    const exportPdfBtn = document.getElementById("export-pdf-btn");
    if (exportPdfBtn) {
      exportPdfBtn.addEventListener("click", exportToPDF);
    }

    const finalSection = document.getElementById("final-section");
    if (finalSection) {
      const sliders = finalSection.querySelectorAll('input[type="range"]');
      const totalScoreValue = document.getElementById("total-score-value");
      const alertMessage = document.getElementById("alert-message");

      function updateSliderValues() {
        let sum = 0;
        sliders.forEach((s) => {
          const val = parseInt(s.value);
          sum += val;
          const valueSpan = s.nextElementSibling;
          if (valueSpan && valueSpan.classList.contains("slider-value")) {
            valueSpan.textContent = val;
          }
        });
        totalScoreValue.textContent = sum;

        if (sum !== 100) {
          alertMessage.classList.add("visible");
          totalScoreValue.classList.add("error");
        } else {
          alertMessage.classList.remove("visible");
          totalScoreValue.classList.remove("error");
        }
        checkSectionCompletion("final-section");
      }

      sliders.forEach((slider) => {
        slider.addEventListener("input", (e) => {
          const currentTotal = Array.from(sliders).reduce(
            (sum, s) => sum + parseInt(s.value),
            0
          );
          const newValue = parseInt(e.target.value);
          const oldValue = parseInt(e.target.dataset.oldValue || 0);
          const projectedTotal = currentTotal - oldValue + newValue;

          if (projectedTotal > 101) {
            e.target.value = oldValue;
            return;
          }

          e.target.dataset.oldValue = newValue;
          updateSliderValues();
        });

        slider.addEventListener("mousedown", () => {
          slider.dataset.oldValue = slider.value;
        });
      });

      updateSliderValues();
    }
  }

  async function exportToPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "mm", "a4");

    const sections = [
      "demographics-section",
      "success-metrics-section",
      "management-section",
      "additional-questions-section",
      "sustainability-section",
      "final-section",
      "results-section",
    ];

    const currentSection = currentSectionIndex;

    for (let i = 0; i < sections.length; i++) {
      showSection(sectionIds.indexOf(sections[i]));
      await new Promise((resolve) => setTimeout(resolve, 500));

      const element = document.getElementById(sections[i]);
      
      // Hide buttons before capturing
      const buttons = element.querySelectorAll('.nav-btn, .continue-btn, .back-btn, #export-pdf-btn');
      buttons.forEach(btn => btn.style.display = 'none');
      
      const canvas = await html2canvas(element, {
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      });
      
      // Restore buttons after capturing
      buttons.forEach(btn => btn.style.display = '');

      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      if (i > 0) doc.addPage();

      doc.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        doc.addPage();
        doc.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
    }

    showSection(currentSection);
    doc.save("hotel-success-metrics-report.pdf");
  }

  // שמירת נתונים בשרת
  function saveToServer(userAnswers, normalizedScores, finalScore, scoreInfo) {
    const demographics = {
      age: document.getElementById('age').value,
      gender: document.querySelector('input[name="gender"]:checked')?.value || '',
      education: document.getElementById('education').value,
      position: document.getElementById('position').value
    };

    const sliderValues = {};
    document.querySelectorAll('#final-section input[type="range"]').forEach(slider => {
      const categoryId = slider.id.replace('slider-', '');
      sliderValues[categoryId] = parseInt(slider.value);
    });

    const surveyData = {
      timestamp: new Date().toISOString(),
      demographics,
      userAnswers,
      sliderValues,
      finalScore: parseFloat(finalScore),
      classification: scoreInfo.classification
    };

    // שליחה לשרת
    fetch('http://localhost:3000/api/save-survey', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(surveyData)
    }).then(response => {
      if (!response.ok) throw new Error('Server error');
    }).catch(() => {
      localStorage.setItem('survey_backup_' + Date.now(), JSON.stringify(surveyData));
    });
  }

  function saveResultsToJSON() {
    const allQuestions = document.querySelectorAll('.question-card');
    const userAnswers = {};
    
    allQuestions.forEach(card => {
      const questionId = card.dataset.question;
      const checkedRadio = card.querySelector('input[type="radio"]:checked');
      if (checkedRadio) {
        userAnswers[questionId] = parseInt(checkedRadio.value);
      }
    });

    const demographics = {
      age: document.getElementById('age').value,
      gender: document.querySelector('input[name="gender"]:checked')?.value || '',
      education: document.getElementById('education').value,
      position: document.getElementById('position').value
    };

    const sliderValues = {};
    document.querySelectorAll('#final-section input[type="range"]').forEach(slider => {
      const categoryId = slider.id.replace('slider-', '');
      sliderValues[categoryId] = parseInt(slider.value);
    });

    const resultsData = {
      timestamp: new Date().toISOString(),
      demographics,
      userAnswers,
      sliderValues,
      resultsContent: document.getElementById('results-content').innerHTML
    };

    const blob = new Blob([JSON.stringify(resultsData, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `hotel_survey_results_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  }

  function loadResultsFromJSON(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const data = JSON.parse(e.target.result);
        
        // טעינת נתונים דמוגרפיים
        if (data.demographics) {
          document.getElementById('age').value = data.demographics.age || '';
          if (data.demographics.gender) {
            const genderRadio = document.querySelector(`input[name="gender"][value="${data.demographics.gender}"]`);
            if (genderRadio) genderRadio.checked = true;
          }
          document.getElementById('education').value = data.demographics.education || '';
          document.getElementById('position').value = data.demographics.position || '';
        }

        // טעינת תשובות השאלות
        if (data.userAnswers) {
          Object.keys(data.userAnswers).forEach(questionId => {
            const questionCard = document.querySelector(`[data-question="${questionId}"]`);
            if (questionCard) {
              const radio = questionCard.querySelector(`input[value="${data.userAnswers[questionId]}"]`);
              if (radio) {
                radio.checked = true;
                questionCard.classList.add('answered');
              }
            }
          });
        }

        // טעינת ערכי הסליידרים
        if (data.sliderValues) {
          Object.keys(data.sliderValues).forEach(categoryId => {
            const slider = document.getElementById(`slider-${categoryId}`);
            if (slider) {
              slider.value = data.sliderValues[categoryId];
              const valueSpan = slider.nextElementSibling;
              if (valueSpan && valueSpan.classList.contains('slider-value')) {
                valueSpan.textContent = data.sliderValues[categoryId];
              }
            }
          });
        }

        // טעינת תוצאות אם קיימות
        if (data.resultsContent) {
          document.getElementById('results-content').innerHTML = data.resultsContent;
          document.getElementById('save-json-btn').style.display = 'inline-block';
          document.getElementById('export-pdf-btn').style.display = 'inline-block';
        }

        // עדכון מצב השלמת הסעיפים
        ['demographics-section', 'success-metrics-section', 'management-section', 
         'additional-questions-section', 'sustainability-section', 'final-section'].forEach(sectionId => {
          checkSectionCompletion(sectionId);
        });

        updateTotalQuestionsCounter();
        
        // מעבר לעמוד התוצאות
        showSection(sectionIds.indexOf('results-section'));
        
        alert('הנתונים נטענו בהצלחה!');
      } catch (error) {
        alert('שגיאה בטעינת הקובץ: ' + error.message);
      }
    };
    reader.readAsText(file);
  }

  // הוספת מאזינים לכפתורי השמירה והטעינה
  document.getElementById('save-json-btn').addEventListener('click', saveResultsToJSON);
  
  document.getElementById('load-json-btn').addEventListener('click', () => {
    document.getElementById('json-file-input').click();
  });
  
  document.getElementById('json-file-input').addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      loadResultsFromJSON(e.target.files[0]);
    }
  });

  showSection(0);
  setupEventListeners();
});
