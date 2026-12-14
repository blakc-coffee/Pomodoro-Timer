# Single-prompt baseline: obvious hackathon ideas to reject

**What this is:** the ideas any team gets by asking an AI assistant one plain question, plus the track clichés that judges at Indian college hackathons see again and again. Use it as a reject list. If a candidate idea matches an entry here, or is just one of these with a new name or one extra feature, treat it as unoriginal.

**How it was made:** this was written without reading any earlier research notes or reports in the repo. Section A simulates what a typical assistant answers on the first try to: *"Give me 10 winning hackathon project ideas for <event>, a <format> hackathon in <city>, India with tracks <tracks>"*. Ideas are listed in the order they would most likely appear. Section B lists ideas that commonly appear in published lists, with links. Section C lists cross-event patterns.

Date compiled: 2026-12-14.

---

## Universal top-20: shows up for almost any prompt

1. AI crop disease detection from a leaf photo (CNN, PlantVillage dataset)
2. AI chatbot or voice assistant in regional languages for farmers, patients or citizens
3. Blockchain supply-chain traceability (farm to fork, drugs, carbon credits)
4. Smart IoT irrigation using soil-moisture sensors, ESP32 and a weather API
5. AI mental-health companion chatbot or mood journal
6. Personalized AI tutor or study planner, including adaptive quizzes
7. AI resume analyzer, ATS scorer or mock-interview bot
8. Phishing URL/email detector or deepfake detector
9. Smart waste segregation bin (camera or sensor) plus a gamified recycling app
10. Carbon-footprint tracker with gamification
11. Disaster or flood early-warning system (IoT sensors plus SMS alerts)
12. Telemedicine or rural health kiosk with AI symptom checker
13. Blockchain certificate or credential verification (degrees, land records)
14. Fake news or misinformation detector
15. Smart parking, traffic signal optimization or pothole detection
16. Women's safety app or wearable (SOS button, GPS, panic alert)
17. AI financial advisor or expense tracker for students and gig workers
18. Accessibility app (sign-language translator, navigation for the blind)
19. Predictive maintenance using vibration sensors plus ML
20. "RAG chatbot over X" or a "multi-agent assistant that automates Y"

---

## A. Per-event naive answers and track clichés

### 1. Agri-Tech Hackathon, KJSCE Mumbai (24h)
Themes: Next-Gen Agri-Tech, Agri-Market Access, Farmer Empowerment, Green Growth, Open Innovation. Partner: a sugarcane research institute.

**Naive top 10**
1. **KisanAI / CropDoc**: Snap a photo of a leaf to get the disease diagnosis and remedy in Marathi or Hindi.
2. **Farm-to-Market Direct Platform**: An app that connects farmers directly to buyers and removes middlemen, with live mandi prices.
3. **Smart Irrigation System**: IoT soil-moisture sensors and weather forecasts automate drip irrigation.
4. **AI Crop Yield Predictor**: ML on soil, weather and historical data predicts yield and recommends crops.
5. **Multilingual Farmer Voice Assistant**: Voice chatbot on WhatsApp/IVR for schemes, prices and advice.
6. **Blockchain Supply-Chain Traceability**: QR code traces produce from farm to consumer.
7. **Sugarcane Health and Ratoon Monitor**: Drone or satellite NDVI to detect red rot and pests in sugarcane fields.
8. **Soil Health Card Analyzer**: Upload a soil test or use sensors to get fertilizer recommendations.
9. **Agri Micro-Finance and Insurance App**: Credit scoring and PMFBY claim filing using crop photos.
10. **Crop Residue / Bagasse to Value Marketplace**: Marketplace for selling farm waste and stubble for biofuel or compost.

**Track clichés**
- Plant disease classifier trained on PlantVillage
- Crop recommendation from NPK, pH and rainfall (Kaggle dataset)
- Mandi price prediction or price-comparison dashboard
- E-commerce "farmer marketplace" app
- IoT soil-moisture and DHT11 irrigation controller
- Weather-alert SMS for farmers
- Government-scheme finder chatbot
- Drone spraying / drone NDVI mapping
- Cold-storage IoT monitoring
- Equipment-rental "Uber for tractors"
- Blockchain-based crop insurance
- Sugarcane: sugar-recovery/yield prediction, harvest-to-mill scheduling, FRP payment tracker

### 2. Inceptrix 3.0, JAIN University Bengaluru (open innovation, "Intelligence Unbound")
**Naive top 10**
1. **Autonomous AI Agent Workspace**: A multi-agent system that plans, researches and executes tasks for students and SMEs.
2. **AI Mental-Health Companion**: Emotion-aware chatbot with mood tracking and crisis escalation.
3. **Personalized AI Tutor**: Adaptive learning paths, doubt solving and quiz generation.
4. **AI Health Diagnostics**: Disease prediction from symptoms, X-rays or reports.
5. **Smart City Traffic Optimizer**: CV-based adaptive signals for Bengaluru traffic.
6. **Deepfake and Misinformation Detector**: Verifies images, video and news.
7. **AI Accessibility Suite**: Sign-language to text/speech, plus scene description for the visually impaired.
8. **Sustainability Copilot**: Carbon tracking and energy optimization for homes and campuses.
9. **AI Legal/Document Assistant**: Summarizes contracts and government documents in simple language.
10. **Hyperlocal Civic Issue Reporter**: Photo plus AI classification routes complaints (potholes, garbage) to BBMP.

**Track clichés (open innovation / "intelligence")**
- "ChatGPT for X" wrapper
- PDF/RAG chatbot
- AI interview coach
- Emotion detection from face/voice
- AI meeting summarizer
- Smart attendance with face recognition
- AI career counsellor
- Lost-and-found app
- Campus event / canteen app
- Bengaluru traffic or water-scarcity dashboards

### 3. DevQuest 2027, CMR University Bengaluru (30h)
Tracks: AI & Open Innovation, Web3 & Blockchain, Hardware Innovation.

**Naive top 10**
1. **AI Multi-Agent Productivity Assistant**: Agents that automate email, calendar and research.
2. **Decentralized Credential Verification**: University certificates issued as NFTs/SBTs.
3. **Smart Health Wearable**: Heart rate, SpO2 and fall detection with alerts.
4. **Blockchain Crowdfunding / Charity Transparency**: Track donations on-chain.
5. **AI-Powered Code Reviewer**: Detects bugs and suggests fixes.
6. **IoT Smart Energy Meter**: Real-time usage and AI saving tips.
7. **Decentralized Voting System**: Tamper-proof campus/municipal elections.
8. **AI + IoT Smart Agriculture**: Sensors plus ML crop advice.
9. **NFT Ticketing Platform**: Stops scalping and fake tickets.
10. **Assistive Smart Glasses/Cane**: Obstacle detection for the visually impaired.

**Track clichés**
- Web3: voting dApp, NFT marketplace, certificate verification, crowdfunding/charity, land registry, supply chain, decentralized social media, DAO for college clubs, P2P lending, medical records on IPFS
- Hardware: smart dustbin, home automation with ESP32, gesture-controlled robot/car, smart helmet, line follower, health band

### 4. Quasar 5.0, VPPCOE Mumbai (36h)
Problem areas: FinTech debt collection, housing-society waste management unit, EdTech placement platform, a vibration problem, design.

**Naive top 10**
1. **AI Debt Collection Assistant**: Predicts default risk, then sends personalized, compliant reminders over WhatsApp/voice.
2. **Smart Society Waste Management System**: IoT fill-level bins, segregation tracking and a resident gamification dashboard.
3. **AI Placement Portal**: Resume parsing, job matching, mock interviews and TPO analytics.
4. **Vibration Monitoring and Predictive Maintenance**: Accelerometer (MPU6050/ADXL345) plus FFT and ML for anomaly alerts.
5. **Ethical Collections Chatbot**: Multilingual negotiation bot offering EMI restructuring.
6. **Waste-to-Compost Tracker**: Organic waste to compost, with a resident rewards wallet.
7. **Skill-Gap Analyzer**: Compares a student's profile to job descriptions and recommends courses.
8. **Structural Vibration Damping**: Smart damper or alert system for buildings and machines.
9. **UI/UX Redesign of a Banking App**: Accessibility-first design for elderly users.
10. **Borrower Sentiment Analyzer**: NLP on call recordings to flag stress or hardship.

**Track clichés**
- Debt: default-risk ML on a Kaggle loan dataset, automated reminder bot, collection-agent CRM dashboard
- Waste: smart bin with ultrasonic sensor plus app, segregation-by-image classifier, reward points per kg, garbage-truck route optimization
- EdTech: resume ATS scorer, AI mock interview, job-matching recommender, placement-statistics dashboard
- Vibration: ESP32 + MPU6050 + FFT + threshold alert, "predictive maintenance" Random Forest
- Design: Figma redesign of an existing app

### 5. Ingenium, Pragyan'27, NIT Trichy (hardware only)
Tracks: Space Tech, Defence, Industrial Automation.

**Naive top 10**
1. **CubeSat Prototype**: Low-cost satellite telemetry with ESP32/LoRa and a ground station.
2. **Autonomous Surveillance Drone**: Object/intruder detection with YOLO on a Jetson/RPi.
3. **Border Intrusion Detection System**: PIR, radar or seismic sensors with a LoRa mesh.
4. **Robotic Arm for Pick-and-Place**: CV-guided sorting on a conveyor.
5. **Predictive Maintenance Node**: Vibration and temperature sensing with edge ML.
6. **Landmine Detection Rover**: Metal detector plus GPS mapping robot.
7. **Smart Soldier Health Monitoring Vest**: Vitals plus GPS sent to the base.
8. **Space Debris Tracking / Star Tracker**: Camera-based attitude determination.
9. **Automated Quality Inspection**: Vision-based defect detection on the line.
10. **Rocket/Model Avionics and Telemetry**: IMU flight computer with parachute deploy.

**Track clichés**
- Space: CubeSat/CanSat, weather balloon, ground station, star tracker, satellite image classifier
- Defence: surveillance robot or drone, landmine rover, soldier health vest, border-intrusion alarm, gesture-controlled bot, auto-aiming turret
- Industrial: conveyor sorting by color/shape, robotic arm, PLC/SCADA dashboard, vibration predictive maintenance, gas-leak detection, worker PPE detection

### 6. BeachHack Season 8, Thrissur, Kerala (36h)
Tracks: Agents in Production, The Toolchain, The Trust Layer, The Rails (UPI/ONDC/DigiLocker/ABDM/Bhashini), The Edge, Earth Systems (fisheries, floods, erosion).

**Naive top 10**
1. **Kerala Flood Early Warning System**: IoT river-level sensors plus ML and Malayalam SMS/WhatsApp alerts.
2. **AI Fisheries Assistant**: Potential Fishing Zone prediction, weather/sea-safety alerts, catch price marketplace.
3. **Bhashini-Powered Multilingual Government Services Bot**: Voice access to schemes in Malayalam.
4. **ONDC Marketplace for Fishermen / Local Artisans**: Sell directly through the ONDC network.
5. **ABDM Health Record Assistant**: Summarizes ABHA records and links to DigiLocker.
6. **Production AI Agent with Observability**: Agent framework with logging, evals and guardrails.
7. **Deepfake / AI-Content Trust Verifier**: Watermark or provenance checker.
8. **Coastal Erosion Monitor**: Satellite imagery plus ML shoreline-change detection.
9. **UPI Fraud Detection**: ML on transaction patterns or scam-message detection.
10. **On-Device Edge AI**: TinyML on ESP32 for offline crop/fish/flood inference.

**Track clichés**
- Agents: "AI agent that books / plans / automates X", LangChain multi-agent, customer-support agent
- Toolchain: AI code reviewer, auto README/docs generator, commit-message generator, CLI copilot
- Trust: deepfake detector, fake-news checker, phishing detector, LLM guardrail/prompt-injection filter
- Rails: UPI expense tracker, UPI fraud detection, DigiLocker document verifier, ONDC seller app, Bhashini translation chatbot, ABDM health record viewer
- Edge: TinyML gesture/keyword spotting, offline voice assistant
- Earth: flood-alert IoT, fish-catch marketplace, fishing-zone predictor, erosion via satellite NDWI, mangrove/carbon tracking

### 7. KAIROS 2027, Sathyabama Chennai (48h, open innovation, AWS-favoured)
**Naive top 10**
1. **Serverless AI Healthcare Assistant on AWS**: Bedrock, Lambda and DynamoDB symptom checker.
2. **Amazon Bedrock RAG Knowledge Bot**: Chat over college/government documents.
3. **Smart Campus with AWS IoT Core**: Energy, attendance and parking monitoring.
4. **AI Resume & Career Platform**: Textract plus Bedrock for resume parsing and job match.
5. **Disaster Response Platform**: Chennai flood alerts with SNS, crowdsourced maps.
6. **Rekognition-Based Attendance / Security**: Face recognition attendance.
7. **AI Personalized Learning Platform**: Adaptive content using SageMaker.
8. **Smart Agriculture on AWS IoT**: Sensors, analytics and alerts.
9. **Fraud Detection with SageMaker**: Real-time transaction scoring.
10. **Accessibility Assistant with Polly/Transcribe**: Speech-to-text and text-to-speech for disabled users.

**Track clichés**
- "Built on AWS" architecture diagrams with Lambda + API Gateway + DynamoDB + S3
- Bedrock chatbot / Bedrock Agents
- Rekognition face attendance
- Textract invoice/document reader
- Polly/Transcribe accessibility
- Chennai flood map
- Hospital queue management
- Cloud cost dashboard

### 8. Hackverse'27, SRM Ramapuram Chennai
Tracks: AI & GenAI apps, Web3, healthcare, cybersecurity, sustainability, smart cities.

**Naive top 10**
1. **GenAI Medical Report Simplifier**: Explains lab reports in plain language/Tamil.
2. **Blockchain Electronic Health Records**: Patient-owned records with consent sharing.
3. **AI Phishing and Scam Detector**: Browser extension plus SMS scanner.
4. **Smart Traffic Management**: CV vehicle counting and adaptive signals.
5. **Carbon Footprint Tracker**: Gamified personal/organizational emissions.
6. **AI Symptom Checker & Telemedicine**: Triage chatbot plus doctor booking.
7. **Smart Waste Management**: IoT bins plus route optimization.
8. **Decentralized Identity (DID) Wallet**: Self-sovereign ID for citizens.
9. **Deepfake Detection Tool**: Image/video authenticity checker.
10. **Smart Water Leak/Quality Monitoring**: Sensors for city water supply.

**Track clichés**
- GenAI: PDF chatbot, AI content generator, AI study buddy
- Web3: EHR on blockchain, voting, NFT certificates
- Healthcare: disease prediction (diabetes/heart, Kaggle), medicine reminder, blood/organ donor finder, hospital bed availability
- Cyber: phishing URL detector, password manager/strength checker, keylogger detector, network IDS on NSL-KDD
- Sustainability: carbon tracker, e-waste locator
- Smart cities: parking, traffic, pothole reporting, smart streetlights

### 9. DeveloperWeek 2027 Hackathon (online)
Sponsor challenges: Crusoe (AI inference), Databricks, Spotify, Red Hat, MESCIUS.

**Naive top 10**
1. **Low-Latency AI Inference App on Crusoe Cloud**: Real-time LLM chat/summarizer served on Crusoe GPUs.
2. **Databricks Lakehouse Analytics Dashboard**: ETL pipeline plus ML insights on a public dataset.
3. **AI Mood-Based Playlist Generator**: Spotify API playlists from mood, weather or journaling.
4. **OpenShift-Deployed Microservices App**: Containerized app with CI/CD on Red Hat OpenShift.
5. **Spreadsheet-Powered Business Dashboard (MESCIUS SpreadJS/Wijmo)**: Interactive reporting UI.
6. **RAG Assistant on Databricks Vector Search**: Q&A over enterprise docs.
7. **Spotify Listening Habits Analyzer**: "Wrapped"-style insights year-round.
8. **Green / Cost-Efficient Inference Router**: Routes requests to the cheapest/cleanest GPU.
9. **AI DevOps Copilot for Red Hat Ansible**: Generates playbooks from natural language.
10. **Podcast Summarizer**: Spotify podcast transcripts summarized by LLM.

**Track clichés**
- Spotify: mood playlist, music recommender, collaborative party queue, "Wrapped" clone, lyrics/visualizer
- Databricks: sales/COVID/stock analytics dashboard, MLflow demo
- Red Hat: "we containerized it and deployed on OpenShift", Ansible playbook generator
- Crusoe: chat app on hosted LLM, "fast inference" demo with no product
- MESCIUS: grid/report dashboard, invoice generator

### 10. Hacksprint 3.0, Coimbatore (36h)
Tracks: AgroTech, EduTech, MedTech, WildVision, Open Innovation.

**Naive top 10**
1. **Crop Disease Detection App**: Leaf image CNN with Tamil remedies.
2. **Human–Wildlife Conflict Early Warning**: Camera trap + YOLO detects elephants near Coimbatore villages, sends SMS alerts.
3. **AI Personalized Learning Platform**: Adaptive quizzes and progress tracking.
4. **AI Disease Prediction from Medical Images**: X-ray/skin lesion classifier.
5. **Wildlife Species Identification / Poaching Detection**: Camera traps + acoustic gunshot detection.
6. **Smart Irrigation for Coconut/Banana Farms**: IoT moisture + weather.
7. **Rural Telemedicine Kiosk**: Vitals + video consult.
8. **Sign Language Learning App**: CV-based gesture recognition.
9. **Smart Medicine Dispenser**: Reminder plus pill box with IoT.
10. **Animal Roadkill / Railway Track Elephant Alert**: Sensors on tracks alert loco pilots.

**Track clichés**
- WildVision: elephant intrusion alert (very common in Coimbatore), species classifier, poaching gunshot detection, forest-fire detection, bird-sound recognition
- Agro: disease detection, crop recommendation, smart irrigation
- Edu: AI tutor, quiz generator, attendance
- Med: disease prediction, smart pill box, telemedicine, blood donor app

### 11. MICROHACK'27, Chennai (36h)
Tracks: AI/ML, IoT & Embedded, Cybersecurity. Automotive embedded focus: EV battery management, secure ECU.

**Naive top 10**
1. **Smart EV Battery Management System**: SoC/SoH estimation with ML, thermal monitoring and cell balancing.
2. **Secure CAN Bus Intrusion Detection**: ML-based anomaly detection on CAN traffic.
3. **EV Battery Thermal Runaway Prediction**: Sensor + ML early warning.
4. **Secure OTA Firmware Update for ECUs**: Signed updates with encryption.
5. **Driver Drowsiness Detection**: Eye-blink CV with alarm.
6. **Predictive Vehicle Maintenance**: OBD-II data + ML.
7. **Smart EV Charging Station Finder & Scheduler**: Slot booking and load balancing.
8. **Accident Detection & Emergency Alert**: Accelerometer + GPS + GSM.
9. **IoT Device Firmware Vulnerability Scanner**.
10. **Battery Health Digital Twin Dashboard**.

**Track clichés**
- BMS with SoC estimation on a Kaggle/NASA battery dataset
- CAN IDS on the Car-Hacking dataset (HCRL)
- Drowsiness detection with dlib EAR
- Accident detection with SIM800 alert
- OBD-II dashboard
- EV charger locator
- Secure boot / AES-encrypted CAN "demo"
- Smart helmet for bikers
- Keyless entry relay-attack prevention

### 12. HackIndia Overdrive, Namakkal TN
Tracks: AI agents, Web3, DeepTech, Hardware/IoT, Open Innovation.

**Naive top 10**
1. **Autonomous AI Agent for Farmers / SMEs**: Agent that handles orders, inventory and payments.
2. **Decentralized Credential Verification**: Blockchain certificates for colleges.
3. **Poultry Farm Smart Monitoring (Namakkal = poultry hub)**: IoT temperature/ammonia sensing and disease alerts.
4. **AI Multi-Agent Research Assistant**: Agents for search, summarize and report.
5. **Blockchain Supply Chain for Eggs/Poultry**: Traceability from farm to market.
6. **Smart Health Wearable**: Vitals + AI anomaly alerts.
7. **DAO-Based Community Funding**: Transparent local project funding.
8. **AI Agent for Job Applications**: Auto-tailors resume and applies.
9. **DeepTech: Quantum-Safe Messaging / Brain-Computer Interface Demo**.
10. **Smart Transport / Truck Fleet Tracking (Namakkal = lorry hub)**: GPS + fuel monitoring.

**Track clichés**
- Agents: email/calendar agent, travel planner agent, job-apply agent, "AutoGPT for X"
- Web3: NFT certificates, crowdfunding, voting, land records, decentralized storage
- DeepTech: "quantum" anything, BCI with an EEG headset, generic satellite imagery
- Hardware: smart home, smart helmet, health band, smart dustbin
- Local: poultry monitoring and truck tracking (obvious once Namakkal is named)

### 13. Hack-Nation Global AI Hackathon (online, 24h, sponsor AI challenges)
**Naive top 10**
1. **Multi-Agent Research Assistant**: Agents collaborate to research and write reports.
2. **AI Voice Agent for Customer Support**: Real-time voice with function calling.
3. **RAG Knowledge Copilot for Enterprises**: Q&A over internal docs.
4. **AI Tutor / Learning Agent**: Socratic tutoring with progress tracking.
5. **AI Health Triage Assistant**.
6. **Agentic Web Browser Automation**: Agent fills forms and shops for you.
7. **AI Code Generator / Debugger Agent**.
8. **Multimodal Accessibility Assistant**: Vision + voice for the blind.
9. **AI Content Moderation / Misinformation Detector**.
10. **Personal Finance AI Agent**.

**Track clichés**
- LLM wrapper apps, PDF chat, meeting summarizer, AI travel planner, AI recipe generator, AI interview coach
- "Agent that does your shopping/emails"
- Text-to-SQL, text-to-slides, AI resume builder

### 14. HackTitan (online; Databases, DevOps, beginner friendly)
**Naive top 10**
1. **Natural Language to SQL Query Assistant**: Ask questions about your database in plain English.
2. **CI/CD Pipeline Dashboard**: Visualizes GitHub Actions builds and failures.
3. **Database Schema Visualizer / ER Diagram Generator**.
4. **AI-Powered Log Analyzer**: Summarizes logs and finds errors.
5. **Student Management / Library Management System**: CRUD with dashboards.
6. **Infrastructure Monitoring Dashboard**: Prometheus + Grafana setup.
7. **Automated Database Backup & Restore Tool**.
8. **Dockerized Microservices Starter Kit**.
9. **Query Performance Optimizer**: Suggests indexes for slow queries.
10. **Uptime Monitor with Slack/Discord Alerts**.

**Track clichés**
- Text-to-SQL chatbot
- CRUD management systems (library, hospital, inventory, hostel)
- Grafana dashboard
- Dockerize-and-deploy demo
- GitHub Actions badge bot
- Log summarizer with an LLM
- Kubernetes cluster visualizer
- DB migration tool

### 15. HACK 2027, Saveetha Chennai (24h)
Tracks: App Development, Cybersecurity.

**Naive top 10**
1. **Women's Safety App**: SOS, live location sharing, shake-to-alert.
2. **AI Phishing Detection App/Extension**.
3. **Secure Password Manager**: Encrypted vault with breach check.
4. **Healthcare Appointment & Records App**.
5. **Scam Call/SMS Detector**: ML on message text.
6. **Campus Utility Super-App**: Attendance, canteen, events.
7. **Secure File Sharing with End-to-End Encryption**.
8. **Malware/APK Analyzer**: Scans Android apps for risky permissions.
9. **Expense Tracker with AI Insights**.
10. **Two-Factor / Biometric Authentication System**.

**Track clichés**
- App: women's safety, campus app, food-waste donation app, blood donor app, expense tracker, to-do/habit tracker, medicine reminder
- Cyber: phishing detector, password checker/manager, keylogger, port scanner, steganography tool, encrypted chat, IDS on NSL-KDD/CICIDS, CAPTCHA, honeypot

### 16. HackNexus'27, KPRIET Coimbatore (24h)
Tracks: AI&ML, Cybersecurity, Industry 4.0, MedTech, Robotics, Open Innovation.

**Naive top 10**
1. **Predictive Maintenance for Textile Machines**: Vibration + ML (Coimbatore textile/pump industry).
2. **AI Defect Detection in Manufacturing**: CV quality inspection.
3. **Network Intrusion Detection System**: ML on network traffic.
4. **AI Disease Detection from Medical Images**.
5. **Autonomous Warehouse Robot**: Line-following/AGV for material handling.
6. **Smart Factory Digital Twin Dashboard**: IoT + 3D visualization.
7. **Worker Safety PPE Detection**: YOLO for helmets/vests.
8. **Smart Wearable Health Monitor**.
9. **Robotic Prosthetic Hand**: EMG-controlled.
10. **Energy Optimization for SMEs**: Smart meters + AI.

**Track clichés**
- Industry 4.0: predictive maintenance, digital twin, PPE detection, conveyor sorting, energy monitoring, inventory with RFID
- Robotics: line follower, pick-and-place arm, gesture bot, hospital delivery robot, firefighting robot
- MedTech: disease prediction, smart pill dispenser, EMG prosthetic, fall detection
- Cyber: IDS, phishing, password tools

### 17. Hackcelerate '27, SRM Ramapuram Chennai (24h)
Tracks: Web3, Healthcare, Hardware & IoT, Environment, Fintech, Open Innovation.

**Naive top 10**
1. **Blockchain Health Records**: Patient-controlled EHR access.
2. **AI Personal Finance Advisor**: Budget tracking and investment tips.
3. **IoT Air Quality Monitoring Network**: Low-cost sensors + public dashboard.
4. **Decentralized Micro-Lending Platform**: P2P loans on smart contracts.
5. **Smart Health Wearable**: Vitals + emergency alerts.
6. **Carbon Credit Marketplace on Blockchain**.
7. **UPI Fraud / Scam Detection**.
8. **Smart Waste Segregation Bin**.
9. **AI Medicine/Prescription Reader**: OCR of handwritten prescriptions.
10. **Renewable Energy P2P Trading on Blockchain**.

**Track clichés**
- Fintech: expense tracker, credit scoring for the unbanked, fraud detection, robo-advisor, split-bill app, financial-literacy game
- Environment: AQI monitor, carbon tracker, tree-plantation tracker, e-waste locator
- Web3/Health/IoT: as in events 3 and 8

### 18. ImpactHack 2027, University of Bristol Mumbai campus
Theme: AI and data science for sustainability, health, finance.

**Naive top 10**
1. **Mumbai Air Quality Prediction & Health Alerts**: ML forecasting AQI + advisories.
2. **AI Credit Scoring for the Unbanked**: Alternative data (UPI, utility bills).
3. **Disease Outbreak Prediction (Dengue/Malaria)**: Weather + case data.
4. **Mumbai Flood Risk Prediction**: Rainfall + drainage data model.
5. **Personal Carbon Footprint Analyzer**: From bank statements/UPI spending.
6. **ESG Score Analyzer for Companies**: NLP on annual reports.
7. **AI Mental Health Risk Detection**: From text/social signals.
8. **Fraud Detection in Digital Payments**.
9. **Energy Consumption Forecasting for Buildings**.
10. **Hospital Resource/Bed Demand Forecasting**.

**Track clichés**
- AQI prediction, flood maps, carbon calculator, ESG/greenwashing NLP, credit scoring, fraud detection on Kaggle credit-card data, stock price prediction with LSTM, diabetes/heart-disease prediction, sentiment analysis, energy forecasting

### 19. She Builds Tech, Kerala Startup Mission (women-only)
Tracks: AI in Education, Health & Wellness, Social Impact.

**Naive top 10**
1. **Women's Safety App with AI**: SOS, safe-route recommendation, unsafe-area heatmap.
2. **Menstrual & Reproductive Health Tracker**: PCOS risk prediction + education.
3. **AI Personalized Tutor in Malayalam**.
4. **Maternal Health Monitoring**: Pregnancy tracker + ASHA worker connect.
5. **Mental Health Companion for Women**: Postpartum depression support.
6. **Women Entrepreneur Marketplace (Kudumbashree)**: Sell homemade products.
7. **Skill Development & Career Re-entry Platform**: For women after a career break.
8. **Elderly Care Companion**: Medication reminders + fall alerts.
9. **Cyber-Harassment Reporting Tool**: Anonymous reporting with evidence collection.
10. **AI Learning Support for Dyslexic/Special-Needs Children**.

**Track clichés**
- Safety app, PCOS predictor, period tracker, maternal health, mental-health chatbot, women-entrepreneur marketplace, career-break return platform, cyber-harassment reporting, self-defense learning app, AI tutor, child-learning disability screening

### 20. DeFy'27, VIT Chennai (Web3 only)
Tracks: DeFi, Public Goods, Open Innovation.

**Naive top 10**
1. **Decentralized Micro-Lending for the Unbanked**: Collateral-light P2P loans.
2. **Transparent Charity / Donation Tracking DAO**.
3. **Decentralized Crowdfunding Platform**.
4. **Tokenized Real-World Assets**: Fractional real estate/gold.
5. **On-Chain Credit Score / Reputation System**.
6. **Quadratic Funding Platform for Public Goods**.
7. **DeFi Yield Aggregator / Portfolio Dashboard**.
8. **Decentralized Identity & Credential Verification**.
9. **Carbon Credit Tokenization Marketplace**.
10. **Decentralized Voting / Governance DAO**.

**Track clichés**
- DeFi: lending/borrowing clone (Aave fork), DEX/AMM clone (Uniswap fork), stablecoin, yield aggregator, crypto savings/chit fund, remittance app, insurance protocol
- Public goods: quadratic funding, charity tracking, grants DAO, open-source contributor rewards, carbon credits
- Other: NFT certificates, NFT ticketing, land registry, voting dApp, supply chain, decentralized social media, play-to-earn game, IPFS file storage

---

## B. Commonly published idea lists (web)

These ideas recur across idea-list sites. Each is listed with the sources where it was found.

**General / India lists**
- Crop health monitoring with AI, soil-health/irrigation advice for farmers. Sources: [DEV Community – SIH 2025](https://dev.to/avinash201199/smart-india-hackathon-sih-2025-828), [PlacementPreparation – SIH ideas](https://www.placementpreparation.io/blog/smart-india-hackathon-project-ideas/)
- Beginner lists: autonomous fetch robot, hospital database system, chatbots, attendance systems. Sources: [Careers360](https://www.careers360.com/courses-certifications/articles/top-hackathon-project-ideas-for-beginners), [Unstop blog](https://unstop.com/blog/hackathon-project-ideas)
- Rapid-prototype lists: AI chatbots, expense trackers, health apps, smart-city tools. Sources: [upGrad](https://upgrad.com/blog/hackathon-project-ideas), [Masai School](https://www.masaischool.com/resources/hackathon-project-ideas-2027)
- Secure remote access for companies. Source: [HackSpark 2025 tracks](https://www.commudle.com/communities/devnexus/hackathons/hackspark-2025/tracks)
- Event landscape: HackIndia scale (25,000 students, 150+ universities), so AI-agent and Web3 ideas are heavily saturated. Source: [C# Corner – HackIndia 2025](https://www.c-sharpcorner.com/news/indias-biggest-ai-hackathon-empowers-25000-students-at-hackindia-2025)

**Agritech**
- Farm-to-buyer logistics marketplace; matching landowners with farmers; crowd investment for farmers. Source: [Wamda – Lebanon agritech hackathon](https://www.wamda.com/en/2017/04/logistics-idea-wins-lebanon-agritech-hackathon)
- Soil sensors + drone imagery + ML. Source: [Cornell CALS – digital ag hackathon](https://cals.cornell.edu/news/2021/03/food-supply-chain-app-wins-digital-ag-hackathon)
- Raspberry Pi camera pest counting. Source: [Raspberry Pi magazine](https://magazine.raspberrypi.com/articles/inventing-tech-for-farming)
- Soil-testing kits, organic fertilizer alternatives, youth/women-in-farming tools. Source: [EEAS Sustainable Agriculture Hackathon](https://www.eeas.europa.eu/sites/default/files/documents/2025/Sustainable%20Agriculture%20Hackathon.docx)
- Precision irrigation, water optimization. Sources: [USDA blog](https://www.usda.gov/about-usda/news/blog/hacking-away-common-agricultural-issues), [Illinois Research Park AgTech Hackathon](https://researchpark.illinois.edu/all-events/agtech-hackathon)
- Indian college agritech themes. Source: [BMSIT/Nitte agritech hackathon](https://bmsit.ac.in/nitte/agritechhackathon)

**Web3**
- Composable dev tools; align with sponsor roadmap. Source: [Alchemy – Web3 hackathon ideas](https://alchemy.com/overviews/web3-hackathon-ideas)
- Decentralized storage, NFT ticketing. Source: [TAIKAI – blockchain project ideas](https://taikai.network/en/blog/blockchain-project-ideas)
- Play-to-earn games, interoperable NFTs. Source: [HackQuest](https://www.hackquest.io/quack-verse/1d2d0f4e-6f30-42ba-89db-6fc2fc046b2b)
- GameFi and consumer tools winning freshers tracks. Source: [HackMD Ethereum hackathon notes](https://hackmd.io/@eYMvHDRTRe-QKhTDLO1KRA/HJA7ICl8bl)
- Classic idea dump (prediction markets, DAOs, identity). Source: [ETHDenver ideas – Medium](https://medium.com/@spencernoon/ethdenver-hackathon-ideas-578504d5a134)

**IoT / Cybersecurity / AI agents**
- IoT: cloud dashboards, device security, IoT malware/anomaly detection, low-cost IoT security lab. Sources: [PlacementPreparation – IoT ideas](https://www.placementpreparation.io/blog/hackathon-project-ideas-for-iot/), [FIU IoT Shield](https://capstone.cs.fiu.edu/projects/p/2025-2026-spring-iot-shield), [SAS – secured IoT devices](https://communities.sas.com/t5/SAS-Hackathon-Team-Profiles-Past/TTKOM-Secured-IoT-Devices/m-p/858144)
- Cyber: password strength checker, phishing email detection (rated "easy"). Source: [PlacementPreparation – cybersecurity ideas](https://www.placementpreparation.io/blog/hackathon-project-ideas-for-cyber-security/)
- Cyber themes: AI model protection, healthcare security, post-quantum readiness, IoT integrity, fraud anomaly detection. Source: [IEEE SA Cybersecurity Hackathon 2026](https://standards.ieee.org/beyond-standards/ieee-sa-cybersecurity-hackathon-2026/)
- AI agents: compliance-deadline nagging agent, secure agents. Sources: [AI Tinkerers Secure Agents Buildathon gallery](https://sf.aitinkerers.org/hackathons/h_3D-tFFdFiYo/all_entries), [TAIKAI – AI project ideas](https://medium.com/taikai/ai-project-ideas-for-your-next-hackathon-86a25097627d)

---

## C. Cross-event rejection heuristics

An idea is **baseline-level** (reject or rework) if any of these hold:
1. **Location noun swap.** It is a top-20 universal idea with a place or group noun added: "…for Kerala fishermen", "…for Namakkal poultry", "…in Tamil".
2. **Obvious local or sponsor link.** It uses the most obvious link to the city or sponsor: elephants in Coimbatore, floods in Chennai/Kerala/Mumbai, sugarcane yield for a sugarcane partner, poultry in Namakkal, textiles in Coimbatore, Bedrock for an AWS event, mood playlists for Spotify.
3. **Kaggle dataset as the core.** The core is a public Kaggle dataset classifier: PlantVillage, NSL-KDD/CICIDS, HCRL car-hacking, NASA battery, credit-card fraud, heart/diabetes, crop recommendation.
4. **Problem statement restated.** It simply restates the track or problem statement as a product ("AI debt collection assistant" for a debt-collection problem statement).
5. **Weak blockchain justification.** The only reason for blockchain is "transparency/immutability": voting, certificates, EHR, supply chain, charity, land records.
6. **Generic "agent".** The "agent" is an LLM wrapper with tool calls for email, calendar, travel, shopping or job applications.
7. **Starter-kit hardware.** The hardware is a standard starter-kit build: ESP32 + DHT11/soil moisture/ultrasonic/MPU6050 + threshold alert + Blynk/Firebase dashboard.
8. **Fashionable label.** It uses "digital twin", "quantum", "BCI" or "satellite NDVI" as a label without a specific, testable problem.

**What survives:** a named, narrow user and moment; a real data source or a constraint the naive list ignores (regulation, a field workflow, a failure mode); and a demo that proves one hard thing rather than ten easy features.
