const express = require('express');
const mongoDB = require('./db');
const cors = require('cors');
const dotenv = require("dotenv");
const InterviewRoutes = require('./routes/interviewRoutes');
const TestRoutes = require('./routes/testRoutes');
const ResumeRoutes = require('./routes/resumeRoutes');
const UploadRoutes = require('./routes/uploadRoutes');
const authRoutes = require('./routes/authRoutes');
const pdfRouter = require("./routes/pdf");
const bodyParser = require("body-parser");

const app = express();

mongoDB();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173","https://prep-start-frontend1.onrender.com"], 
    credentials: true, 
  })
);


app.use(bodyParser.json({ limit: "10mb" }));

app.use("/api/auth", authRoutes);
app.use("/api/pdf", pdfRouter);
app.use('/api',InterviewRoutes);
app.use('/api/questions',TestRoutes);
app.use("/api/resumes", ResumeRoutes); 
app.use("/api/upload", UploadRoutes); 


const PORT = process.env.PORT|| 5000;
app.listen(PORT , () => {
    console.log(`http://localhost:${5000}`);
});