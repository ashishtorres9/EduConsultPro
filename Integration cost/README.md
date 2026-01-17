# CMST AI Counselor 🎓

**CMST (Consultancy Management System) AI Counselor** is a next-generation education consultancy interface designed specifically for students in **Nepal** planning to study abroad (Australia, Canada, USA, UK, etc.).

This application leverages **Google's Gemini 2.5 Flash** model to provide real-time, personalized course recommendations, analyze visa risks, and transcribe voice explanations for study gaps. It features a robust role-based architecture catering to Students, Counselors, and Admins.

![App Screenshot](https://via.placeholder.com/800x400?text=CMST+AI+Counselor+UI)

## ✨ Key Features

### 1. 🧠 AI-Powered Counseling Wizard
A 6-step guided process that collects student data and uses Generative AI to:
*   **Analyze Profiles**: Evaluates academic history, English scores (IELTS/PTE), and financial background.
*   **Assess Visa Risk**: Calculates 'Low', 'Medium', or 'High' risk based on GTE/GS (Genuine Student) criteria specific to Nepali students.
*   **Suggest Courses**: Recommends tailored university courses with tuition fees, location, and reasoning.
*   **Multi-Select Shortlisting**: Students can build a list of multiple universities they wish to apply to.

### 2. 📊 Dynamic Student Dashboard
*   **Real-time Progress**: A dynamic progress bar that calculates profile completeness based on filled data and uploaded documents.
*   **Application Management**: View and manage the list of shortlisted universities and their statuses.
*   **Action Items**: Smart "Pending Actions" list prompting users to upload missing documents (Passport, Transcripts, etc.).

### 3. ⚖️ Course Comparison Tool
*   **Side-by-Side View**: Compare up to 3 AI-suggested universities.
*   **Detailed Metrics**: Compare tuition fees, locations, regional PR points, and visa risk ratings to make informed decisions.

### 4. 🎙️ Voice-to-Text Gap Analysis
*   **Multilingual Support**: Students can speak in a mix of **Nepali and English** to explain study gaps.
*   **AI Transcription**: The app records audio, transcribes it using Gemini, and validates the reason against visa norms.

### 5. 👥 Role-Based Portals
*   **Student Portal**: For counseling, application tracking, and document submission.
*   **Counselor Portal**: Dashboard to view assigned students, filter by risk/status, and review profiles.
*   **Admin Portal**: High-level business insights, revenue tracking, and system health monitoring.

---

## 🛠️ Technology Stack

*   **Frontend**: React 19, TypeScript
*   **Styling**: Tailwind CSS, Lucide React (Icons)
*   **AI/LLM**: Google GenAI SDK (`@google/genai`) - Model: `gemini-2.5-flash`
*   **Build Tool**: Vite

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18 or higher)
*   A valid **Google Gemini API Key**

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/cmst-ai-counselor.git
    cd cmst-ai-counselor
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env` file in the root directory and add your API key:
    ```env
    API_KEY=your_google_gemini_api_key_here
    ```
    *Note: Since this is a client-side prototype, ensure you secure your API key in production environments (e.g., via a proxy server).*

4.  **Run the application**
    ```bash
    npm start
    # or
    npm run dev
    ```

---

## 📂 Project Structure

```
├── components/
│   ├── AIChat.tsx             # Floating AI Assistant
│   ├── CounselingWizard.tsx   # Core 6-step AI counseling logic
│   ├── VoiceRecorder.tsx      # Audio recording component
│   ├── AdminDashboard.tsx     # Admin view with charts/stats
│   └── CounselorDashboard.tsx # Counselor view for student management
├── services/
│   └── geminiService.ts       # Gemini API integration (Suggestions, Transcription)
├── types.ts                   # TypeScript interfaces (StudentProfile, Application, etc.)
├── App.tsx                    # Main layout, State Management, and Routing logic
├── index.html                 # Entry HTML
└── metadata.json              # App metadata
```

---

## 🛡️ Privacy & Permissions

*   **Microphone**: The app requests microphone access only when the user chooses to record a voice explanation for their study gap.
*   **Data Handling**: Student data is processed in real-time by the AI for the session. In a production environment, this would connect to a secure backend database.

---

## 🤝 Contributing

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

**Developed for CMST Education Consultancy**