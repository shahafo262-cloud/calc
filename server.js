const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});
app.use(express.static(__dirname));

// שמירת נתוני סקר
app.post("/api/save-survey", (req, res) => {
  console.log("Received survey data:", req.body);
  const surveyData = req.body;
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `survey_${timestamp}.json`;

  // יצירת תיקיית data אם לא קיימת
  const dataDir = path.join(__dirname, "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
  }

  // שמירת הנתונים לקובץ JSON
  fs.writeFileSync(
    path.join(dataDir, filename),
    JSON.stringify(surveyData, null, 2)
  );

  // הוספה לקובץ CSV מרכזי
  const csvFile = path.join(dataDir, "survey_data.csv");

  // יצירת שורת CSV עם כל הנתונים
  const allAnswers = Object.values(surveyData.userAnswers).join(",");
  const allSliders = Object.values(surveyData.sliderValues).join(",");
  const csvRow = `${surveyData.timestamp},${surveyData.demographics.age},${surveyData.demographics.gender},${surveyData.demographics.education},${surveyData.demographics.position},${surveyData.finalScore},${surveyData.classification},${allAnswers},${allSliders}\n`;

  if (!fs.existsSync(csvFile)) {
    const answerHeaders = Object.keys(surveyData.userAnswers).join(",");
    const sliderHeaders = Object.keys(surveyData.sliderValues).join(",");
    const header = `timestamp,age,gender,education,position,finalScore,classification,${answerHeaders},${sliderHeaders}\n`;
    fs.writeFileSync(csvFile, header);
  }

  fs.appendFileSync(csvFile, csvRow);

  res.json({ success: true });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "calculator.html"));
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
