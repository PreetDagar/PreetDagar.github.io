export const profile={name:'Preet Dagar',role:'Aspiring Software Engineer',location:'Faridabad, Haryana, India',email:'preetdagar007@gmail.com',phone:'+91 72060 90393',github:'https://github.com/PreetDagar',linkedin:'https://www.linkedin.com/in/preet-dagar-3b3565353',intro:'I build software, explore intelligent systems, and turn ideas into practical applications. My interests span software engineering, machine learning, deep learning, and Generative AI.'};
export const skillGroups=[
{title:'Programming',items:['Python','C++','SQL']},{title:'Computer Science',items:['Data Structures & Algorithms','OOP','DBMS','Operating Systems']},{title:'Machine Learning',items:['Scikit-learn','Logistic Regression','Classification','Regression','Feature Engineering']},{title:'Deep Learning & AI',items:['TensorFlow','ANN','CNN','Generative AI','Google Gemini API']},{title:'Data & Visualization',items:['NumPy','Pandas','EDA','Matplotlib','Seaborn','Power BI','Excel']},{title:'Web & Cloud',items:['React.js','Vite','AWS Fundamentals']}];
export const projects=[
{number:'01',name:'SpeakWise — Multilingual Pronunciation Trainer',category:'Desktop Application · Speech Technology',description:'A multilingual pronunciation practice application with speech recognition, text-to-speech playback, custom practice sentences, and language support for English, Hindi, Punjabi, Spanish, French, and German.',details:['Built a desktop interface using CustomTkinter.','Integrated speech capture and recognition using SpeechRecognition and PyAudio.','Used Edge TTS voices where available and gTTS for Punjabi speech output.','Added custom practice, plus translation and transliteration support for non-English text.','Provides a text-similarity score based on recognized speech and the reference sentence.'],stack:['Python','CustomTkinter','SpeechRecognition','PyAudio','Edge TTS','gTTS'],github:'https://github.com/PreetDagar/Pronunciation_Trainer',featured:true},
{number:'02',name:'AI Component Generator',category:'Generative AI · Web Application',description:'An AI-powered web application that generates responsive UI components from natural-language prompts using Google Gemini API.',details:['Built the frontend with React.js and Vite.','Integrated Google Gemini API for frontend code generation.','Added live preview, code copying, exporting, and opening generated components in a new tab.'],stack:['React.js','Vite','Google Gemini API','JavaScript'],github:'https://github.com/PreetDagar/ai-component-generator',featured:true},
{number:'03',name:'Loan Approval Prediction',category:'Machine Learning · Classification',description:'A machine-learning classification project that predicts loan approval outcomes from applicant and financial information.',details:['Performed data cleaning, preprocessing, exploratory data analysis, and feature engineering.','Worked with applicant income, loan amount, credit history, education, employment status, and marital status.','Encoded categorical features and trained a Logistic Regression model.','Evaluated using accuracy, precision, recall, F1-score, ROC-AUC, and a confusion matrix.'],stack:['Python','Pandas','NumPy','Scikit-learn','Logistic Regression','Power BI','Excel'],github:'https://github.com/PreetDagar/Loan-Approval-Prediction',featured:true},
{number:'04',name:'Plant Disease Detection',category:'Deep Learning · Computer Vision',description:'A CNN-based image classification project for identifying healthy and diseased crop leaves.',details:['Worked with image datasets to classify healthy and diseased crop leaves.','Designed and trained a CNN architecture using TensorFlow.','Explored techniques to address overfitting, underfitting, and training instability.','Evaluated using precision, recall, F1-score, and confusion matrices.'],stack:['Python','TensorFlow','CNN','Deep Learning'],github:'https://github.com/PreetDagar/Plant_Disease_Prediction'},
{number:'05',name:'Emotion Detection NLP',category:'Natural Language Processing',description:'An NLP text-classification application that predicts Joy, Sadness, Anger, Fear, Love, and Surprise.',details:['Implemented text cleaning, lowercasing, punctuation removal, and stopword removal.','Applied Bag of Words and TF-IDF feature extraction.','Compared Logistic Regression and Naive Bayes classifiers.','Achieved 87.22% accuracy using Logistic Regression with Bag of Words on the evaluated test dataset.','Built a Streamlit interface for real-time predictions and confidence-score visualization.'],stack:['Python','Scikit-learn','NLTK','Streamlit','NLP'],github:'https://github.com/PreetDagar/Emotion_Detection_NLP/tree/main'},
{
  number: '06',
  name: 'Career Analyzer',
  category: 'Full-Stack Development · Career Analysis',
  description: 'A career analysis platform designed to help users evaluate professional profiles and explore suitable career opportunities.',
  details: [
    'Developed a career analysis application using Python.',
    'Implemented backend functionality and API endpoints.',
    'Integrated database functionality for managing application data.'
  ],
  stack: [
    'Python',
    'FastAPI',
    'PostgreSQL',
    'SQLAlchemy',
    'REST API'
  ],
  github: 'https://github.com/PreetDagar/career-analyzer',
  featured: true
}

];
export const education=[{institution:'J.C. Bose University of Science & Technology, YMCA',place:'Faridabad, Haryana',qualification:'B.Tech — Information Technology',period:'2023 – 2027',result:'CGPA: 7.25 / 10'},{institution:'S P S International',place:'Palwal, Haryana',qualification:'Class XII · CBSE',period:'2023',result:'84.40%'},{institution:"St. Anthony's Convent School",place:'Palwal, Haryana',qualification:'Class X · CBSE',period:'2021',result:'95.80%'}];
