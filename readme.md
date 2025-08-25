# 📧 Mail Tracer - Email Analysis Tool

**Built for Lucid Growth Assignment**

A sophisticated full-stack application that analyzes email headers to trace the receiving chain and identify Email Service Providers (ESPs). This tool helps understand email delivery paths and detect sending infrastructure.

## 🚀 Features

- **Smart ESP Detection**: Automatically identifies email service providers (Gmail, Outlook, Amazon SES, SendGrid, etc.)
- **Receiving Chain Visualization**: Visual timeline showing email journey through servers
- **Header Parsing**: Advanced parsing of raw email headers with detailed analysis
- **Responsive UI**: Beautiful, mobile-friendly interface built with Next.js and Tailwind CSS
- **Real-time Analysis**: Instant email header processing with confidence scoring
- **Copy-Paste Interface**: No email configuration needed - just paste raw headers

## 🛠 Tech Stack

### Frontend
- **Next.js 15** with TypeScript
- **Tailwind CSS** for responsive styling
- **React Components** with modern hooks

### Backend
- **NestJS** framework with TypeScript
- **Express.js** server with CORS support
- **Advanced Header Parsing** algorithms
- **ESP Detection Engine** with pattern matching

### Database
- **MongoDB** (optional - currently using in-memory storage)
- Data persistence for analysis history

## 📦 Project Structure

```
mail-tracer/
├── backend/              # NestJS API server
│   ├── src/
│   │   ├── email/        # Email processing modules
│   │   │   ├── email.controller.ts
│   │   │   ├── email.service.ts
│   │   │   ├── email-parser.service.ts
│   │   │   └── email.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
├── frontend/             # Next.js frontend
│   ├── src/
│   │   ├── app/         # App router pages
│   │   ├── components/  # React components
│   │   │   ├── EmailAnalyzer.tsx
│   │   │   └── EmailResults.tsx
│   │   └── globals.css
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd mail-tracer
```

2. **Setup Backend**
```bash
cd backend
npm install
npm run start:dev
```
Backend runs on: http://localhost:3001

3. **Setup Frontend** (in new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:3000

## 📋 How to Use

### Getting Raw Email Headers

**Gmail:**
1. Open the email in Gmail
2. Click the three dots (⋮) menu
3. Select "Show original"
4. Copy all the headers from the displayed content

**Outlook:**
1. Right-click on the email
2. Select "View source" or "Message source"
3. Copy the headers section

**Yahoo Mail:**
1. Open the email
2. Click "More" menu
3. Select "View raw message"
4. Copy the headers

### Using the Application

1. **Open the application** at http://localhost:3000
2. **Paste raw headers** into the text area
3. **Click "Analyze Email Headers"**
4. **View results** including:
   - ESP detection with confidence score
   - Email receiving chain visualization
   - Technical analysis summary

## 🔍 ESP Detection

The application detects the following Email Service Providers:

| ESP | Detection Signals |
|-----|------------------|
| Gmail | `gmail.com` in received headers, `@gmail.com` message-id, `x-google-smtp-source` |
| Outlook/Hotmail | `outlook.com`/`hotmail.com` domains, `x-microsoft-antispam` headers |
| Amazon SES | `amazonses.com` servers, `x-ses-*` or `x-amz-*` headers |
| SendGrid | `sendgrid.com` infrastructure, `x-sg-*` headers |
| Mailgun | `mailgun` in received headers, `x-mailgun*` headers |
| Zoho Mail | `zoho.com` domains and servers |
| Yahoo Mail | `yahoo.com` domains and infrastructure |

## 🌐 API Endpoints

### POST `/api/email/analyze`
Analyzes raw email headers

**Request Body:**
```json
{
  "rawHeaders": "Delivered-To: user@gmail.com\nReceived: by 2002:a05:6a00..."
}
```

**Response:**
```json
{
  "id": "unique-analysis-id",
  "success": true,
  "data": {
    "receivingChain": [...],
    "espDetection": {
      "esp": "Gmail",
      "confidence": 67,
      "detectedBy": ["received", "x-google-smtp-source"]
    },
    "messageId": "<message@gmail.com>",
    "subject": "Test Email"
  },
  "processedAt": "2025-08-25T10:00:00Z"
}
```

### GET `/api/email/analysis/:id`
Retrieves specific analysis by ID

### GET `/api/email/analyses`
Gets all analysis history

## 🧪 Testing

### Backend API Testing
```bash
curl -X POST http://localhost:3001/api/email/analyze \
  -H "Content-Type: application/json" \
  -d '{"rawHeaders": "your-email-headers-here"}'
```

### Example Headers for Testing
```
Delivered-To: user@gmail.com
Received: by 2002:a05:6a00:2187:b0:6fd:b1f4:d45f with SMTP id a7csp123456lrc;
        Thu, 25 Aug 2025 02:30:00 -0700 (PDT)
X-Google-SMTP-Source: ABCD12345
Message-ID: <CABc123def456@mail.gmail.com>
From: Example <noreply@example.com>
To: user@gmail.com
Subject: Test Email for Analysis
```

## 🚀 Deployment

### Quick Deploy
- **Frontend**: Deploy to [Vercel](https://vercel.com) (recommended)
- **Backend**: Deploy to [Render](https://render.com) (recommended)
- **Full Guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions

### Deployment URLs
- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://your-backend-name.onrender.com`
- **API**: `https://your-backend-name.onrender.com/api/email/analyze`

### One-Click Deploy
Both services support automatic deployments from your GitHub repository. See the deployment guide for detailed setup instructions.

## 🔧 Configuration

### Environment Variables
Create `.env` files in both frontend and backend:

**Backend `.env`:**
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/mail-tracer  # Optional
```

**Frontend `.env.local`:**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001  # Update for production
```

## 🧠 Technical Details

### Email Header Parsing Algorithm
- Parses multiline headers with proper folding
- Extracts `Received:` chains in chronological order
- Identifies timestamps, server names, and routing information

### ESP Detection Logic
- Pattern-based matching against known ESP signatures
- Confidence scoring based on multiple detection signals
- Fallback to "Unknown" with low confidence for unrecognized ESPs

### Performance Optimizations
- In-memory storage for fast retrieval
- Efficient regex patterns for header parsing
- Responsive design with mobile-first approach

## 📊 Analysis Features

### Receiving Chain Visualization
- Step-by-step server routing display
- Timestamp extraction and formatting
- Server name and routing information

### ESP Confidence Scoring
- Multiple signal detection (30%+ confidence typical)
- Color-coded confidence levels (Green: 80%+, Yellow: 60-79%, Red: <60%)
- Detailed breakdown of detection signals

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode Support**: Automatic theme detection
- **Loading States**: Visual feedback during processing
- **Error Handling**: User-friendly error messages
- **Copy-Paste Interface**: No complex setup required

## 🚧 Future Enhancements

- [ ] **MongoDB Integration**: Persistent storage for analysis history
- [ ] **Advanced Visualizations**: D3.js email path diagrams
- [ ] **Bulk Analysis**: Process multiple emails simultaneously
- [ ] **Export Features**: JSON/CSV export of analysis results
- [ ] **Email Health Scoring**: Deliverability assessment
- [ ] **Real-time Email Integration**: Direct email provider APIs

## 📝 Development Notes

### Code Quality
- TypeScript for type safety
- ESLint for code consistency
- Modular architecture with clear separation of concerns
- Comprehensive error handling and validation

### Security Considerations
- CORS properly configured
- No sensitive data stored
- Input validation and sanitization
- Safe header parsing without code execution

## 👨‍💻 Development Team

Built by **Sreejith Sreejayan** for **Lucid Growth Assignment**

- **Email Analysis**: Advanced header parsing and ESP detection
- **Full-Stack Development**: NestJS backend + Next.js frontend
- **Responsive Design**: Mobile-first UI with Tailwind CSS
- **API Design**: RESTful endpoints with proper error handling

---

### 🏆 Assignment Completion Status

- ✅ **Functionality**: Email header parsing and ESP detection working
- ✅ **Code Quality**: Clean, modular, and well-documented TypeScript code
- ✅ **UI/UX**: Responsive, intuitive interface with professional design
- ✅ **Technical Accuracy**: Correct receiving chain extraction and ESP identification
- 🚀 **Ready for Deployment**: Both frontend and backend deployment-ready

**Live Demo URLs will be provided after deployment**
