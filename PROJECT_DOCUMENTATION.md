# Mail Tracer - Project Documentation

## Project Overview

**Mail Tracer** is a sophisticated full-stack application that analyzes email headers to trace the receiving chain and identify Email Service Providers (ESPs). Built for the Lucid Growth Assignment, this tool provides deep insights into email delivery paths and sending infrastructure.

### Key Features

- **Smart ESP Detection**: Automatically identifies email service providers with confidence scoring
- **Receiving Chain Visualization**: Visual timeline showing email journey through servers
- **Advanced Header Parsing**: Sophisticated parsing of raw email headers with detailed analysis
- **Responsive UI**: Beautiful, mobile-friendly interface built with modern web technologies
- **Real-time Analysis**: Instant email header processing with detailed results
- **Copy-Paste Interface**: No email configuration needed - just paste raw headers

## Architecture & Technical Stack

### Frontend (Next.js 15)
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS v4 for responsive design
- **State Management**: React hooks for local state
- **Build Tool**: Turbopack for fast development

### Backend (NestJS)
- **Framework**: NestJS with TypeScript
- **Runtime**: Node.js with Express.js
- **Architecture**: Modular, service-oriented architecture
- **CORS**: Configured for cross-origin requests
- **Error Handling**: Comprehensive error handling with HTTP status codes

### Data Storage
- **Current**: In-memory storage using Map data structure
- **Future**: MongoDB integration planned for persistence

## Project Structure

```
mail-tracer/
├── backend/                    # NestJS API server
│   ├── src/
│   │   ├── email/             # Email processing modules
│   │   │   ├── email.controller.ts      # API endpoints
│   │   │   ├── email.service.ts         # Business logic
│   │   │   ├── email-parser.service.ts  # Header parsing engine
│   │   │   └── email.module.ts          # Module configuration
│   │   ├── app.module.ts      # Main application module
│   │   └── main.ts            # Application entry point
│   ├── package.json           # Backend dependencies
│   └── tsconfig.json          # TypeScript configuration
├── frontend/                   # Next.js frontend
│   ├── src/
│   │   ├── app/               # App router pages
│   │   │   ├── layout.tsx     # Root layout
│   │   │   └── page.tsx       # Home page
│   │   ├── components/        # React components
│   │   │   ├── EmailAnalyzer.tsx    # Header input form
│   │   │   └── EmailResults.tsx     # Results display
│   │   └── globals.css        # Global styles
│   ├── package.json           # Frontend dependencies
│   └── tsconfig.json          # TypeScript configuration
└── README.md                   # Project overview
```

## Setup & Installation

### Prerequisites
- **Node.js**: Version 18 or higher
- **npm**: Node package manager (comes with Node.js)
- **Git**: For cloning the repository

### Step-by-Step Setup

#### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd mail-tracer
```

#### 2. Backend Setup
```bash
cd backend
npm install
npm run start:dev
```
The backend will start on **http://localhost:3001**

#### 3. Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```
The frontend will start on **http://localhost:3000**

#### 4. Environment Configuration

**Backend Environment Variables** (create `backend/.env`):
```env
PORT=3001
NODE_ENV=development
# Optional: MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/mail-tracer
```

**Frontend Environment Variables** (create `frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Available Scripts

#### Backend Scripts
```bash
npm run start:dev      # Development mode with hot reload
npm run start          # Production mode
npm run build          # Build for production
npm run test           # Run unit tests
npm run test:e2e       # Run end-to-end tests
npm run lint           # Lint code with ESLint
npm run format         # Format code with Prettier
```

#### Frontend Scripts
```bash
npm run dev            # Development mode with Turbopack
npm run build          # Build for production
npm run start          # Start production server
npm run lint           # Lint code with ESLint
```

## API Documentation

### Base URL
```
http://localhost:3001/api/email
```

### Endpoints

#### 1. Analyze Email Headers
**POST** `/api/email/analyze`

Analyzes raw email headers and returns detailed analysis.

**Request Body:**
```json
{
  "rawHeaders": "Delivered-To: user@gmail.com\nReceived: by 2002:a05:6a00..."
}
```

**Response (Success):**
```json
{
  "id": "abc123def456",
  "success": true,
  "data": {
    "receivingChain": [
      {
        "server": "Hop 1",
        "timestamp": "Thu, 25 Aug 2025 02:30:00 -0700 (PDT)",
        "by": "2002:a05:6a00:2187:b0:6fd:b1f4:d45f",
        "from": "mail-ej1-f45.google.com"
      }
    ],
    "espDetection": {
      "esp": "Gmail",
      "confidence": 67,
      "detectedBy": ["received", "x-google-smtp-source"]
    },
    "messageId": "<CABc123def456@mail.gmail.com>",
    "subject": "Test Email for Analysis",
    "timestamp": "2025-01-27T10:00:00.000Z"
  },
  "processedAt": "2025-01-27T10:00:00.000Z"
}
```

**Response (Error):**
```json
{
  "id": "abc123def456",
  "success": false,
  "error": "Raw headers are required",
  "processedAt": "2025-01-27T10:00:00.000Z"
}
```

**HTTP Status Codes:**
- `200`: Success
- `400`: Bad Request (missing or invalid headers)
- `500`: Internal Server Error

#### 2. Get Analysis by ID
**GET** `/api/email/analysis/:id`

Retrieves a specific analysis by its unique ID.

**Response:**
```json
{
  "receivingChain": [...],
  "espDetection": {...},
  "rawHeaders": {...},
  "messageId": "...",
  "subject": "...",
  "timestamp": "..."
}
```

**HTTP Status Codes:**
- `200`: Success
- `404`: Analysis not found

#### 3. Get All Analyses
**GET** `/api/email/analyses`

Retrieves all stored analyses, sorted by timestamp (newest first).

**Response:**
```json
[
  {
    "id": "abc123def456",
    "data": {
      "receivingChain": [...],
      "espDetection": {...},
      "rawHeaders": {...},
      "messageId": "...",
      "subject": "...",
      "timestamp": "..."
    }
  }
]
```

### API Testing Examples

#### Using cURL
```bash
# Analyze email headers
curl -X POST http://localhost:3001/api/email/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "rawHeaders": "Delivered-To: user@gmail.com\nReceived: by 2002:a05:6a00:2187:b0:6fd:b1f4:d45f with SMTP id a7csp123456lrc;\n        Thu, 25 Aug 2025 02:30:00 -0700 (PDT)\nX-Google-SMTP-Source: ABCD12345\nMessage-ID: <CABc123def456@mail.gmail.com>\nFrom: Example <noreply@example.com>\nTo: user@gmail.com\nSubject: Test Email for Analysis"
  }'

# Get analysis by ID
curl http://localhost:3001/api/email/analysis/abc123def456

# Get all analyses
curl http://localhost:3001/api/email/analyses
```

#### Using Postman
1. **POST** `http://localhost:3001/api/email/analyze`
2. Set `Content-Type: application/json`
3. Body (raw JSON):
```json
{
  "rawHeaders": "Your email headers here..."
}
```

## How It Works

### 1. Email Header Parsing Process

The application uses a sophisticated parsing algorithm:

1. **Text Processing**: Splits raw header text into lines
2. **Header Extraction**: Identifies header names and values
3. **Folding Handling**: Properly handles multi-line headers
4. **Normalization**: Converts headers to lowercase for consistent processing

### 2. ESP Detection Algorithm

The ESP detection uses a pattern-matching approach:

1. **Pattern Rules**: Predefined patterns for each ESP
2. **Multi-Signal Detection**: Looks for multiple indicators
3. **Confidence Scoring**: Calculates confidence based on matches
4. **Best Match Selection**: Returns the ESP with highest confidence

**Supported ESPs:**
- **Gmail**: `gmail.com` domains, `x-google-smtp-source` headers
- **Outlook/Hotmail**: `outlook.com`/`hotmail.com` domains, `x-microsoft-antispam`
- **Amazon SES**: `amazonses.com` servers, `x-ses-*` headers
- **SendGrid**: `sendgrid.com` infrastructure, `x-sg-*` headers
- **Mailgun**: `mailgun` servers, `x-mailgun*` headers
- **Zoho Mail**: `zoho.com` domains and servers
- **Yahoo Mail**: `yahoo.com` domains and infrastructure

### 3. Receiving Chain Extraction

1. **Header Identification**: Finds all `Received:` headers
2. **Pattern Matching**: Extracts server names, timestamps, and routing info
3. **Chronological Ordering**: Maintains proper email journey sequence
4. **Data Normalization**: Formats data for consistent display

## Frontend Components

### EmailAnalyzer Component
- **Purpose**: Handles user input of raw email headers
- **Features**: 
  - Large textarea for header input
  - Example headers button for testing
  - Form validation and error handling
  - Loading states during analysis
  - Instructions for getting headers from different email providers

### EmailResults Component
- **Purpose**: Displays analysis results
- **Features**:
  - ESP detection with confidence scoring
  - Receiving chain visualization
  - Message metadata display
  - Responsive design for all screen sizes

## Testing

### Backend Testing
```bash
cd backend
npm run test           # Unit tests
npm run test:watch     # Watch mode
npm run test:cov       # Coverage report
npm run test:e2e       # End-to-end tests
```

### Frontend Testing
```bash
cd frontend
npm run test           # Run tests (if configured)
npm run lint           # Code linting
```

### Manual Testing
1. Start both backend and frontend
2. Open http://localhost:3000
3. Use the example headers button
4. Verify results display correctly
5. Test with different email header formats

## Deployment

### Backend Deployment (Render)
1. **Connect Repository**: Link your GitHub repo to Render
2. **Environment Variables**: Set production environment variables
3. **Build Command**: `npm run build`
4. **Start Command**: `npm run start:prod`
5. **Port**: Use `$PORT` environment variable

### Frontend Deployment (Vercel)
1. **Import Project**: Connect your GitHub repo to Vercel
2. **Environment Variables**: Set `NEXT_PUBLIC_API_URL` to your backend URL
3. **Build Settings**: Vercel auto-detects Next.js settings
4. **Deploy**: Automatic deployment on push to main branch

### Production Environment Variables

**Backend:**
```env
PORT=3001
NODE_ENV=production
MONGODB_URI=your_mongodb_connection_string
```

**Frontend:**
```env
NEXT_PUBLIC_API_URL=https://your-backend-name.onrender.com
```

## 🔧 Configuration & Customization

### Adding New ESP Detection Rules

To add support for a new email service provider:

1. **Edit** `backend/src/email/email-parser.service.ts`
2. **Add** new rule to `detectionRules` array:
```typescript
{
  esp: 'New ESP Name',
  patterns: [
    { header: 'received', pattern: /newesp\.com/i },
    { header: 'x-newesp-', pattern: /.+/ },
  ]
}
```

### Customizing Header Parsing

The header parsing logic can be customized in:
- `parseHeadersText()` method for basic parsing
- `extractReceivingChain()` method for chain extraction
- `detectESP()` method for ESP detection

### Styling Customization

Frontend styling uses Tailwind CSS:
- **Colors**: Customize in `tailwind.config.js`
- **Components**: Modify component files in `src/components/`
- **Layout**: Update `src/app/layout.tsx` for global changes

## Troubleshooting

### Common Issues

#### Backend Won't Start
- **Port Conflict**: Check if port 3001 is available
- **Dependencies**: Run `npm install` in backend directory
- **Node Version**: Ensure Node.js 18+ is installed

#### Frontend Can't Connect to Backend
- **CORS Issues**: Verify backend CORS configuration
- **Port Mismatch**: Check `NEXT_PUBLIC_API_URL` in frontend
- **Backend Status**: Ensure backend is running on correct port

#### ESP Detection Not Working
- **Header Format**: Verify headers are properly formatted
- **Pattern Matching**: Check ESP detection patterns in parser service
- **Confidence Scoring**: Review detection algorithm logic

### Debug Mode

**Backend Debug:**
```bash
cd backend
npm run start:debug
```

**Frontend Debug:**
- Open browser developer tools
- Check Network tab for API calls
- Review Console for error messages

## Performance & Optimization

### Current Optimizations
- **In-Memory Storage**: Fast data access for analysis results
- **Efficient Parsing**: Optimized regex patterns for header extraction
- **Lazy Loading**: Components load only when needed
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Future Optimizations
- **Database Integration**: MongoDB for persistent storage
- **Caching**: Redis for frequently accessed data
- **CDN**: Static asset optimization
- **API Rate Limiting**: Protect against abuse

## Security Considerations

### Current Security Features
- **Input Validation**: Proper validation of email headers
- **CORS Configuration**: Restricted to specific origins
- **Error Handling**: No sensitive information in error messages
- **Type Safety**: TypeScript prevents type-related vulnerabilities

### Security Best Practices
- **Environment Variables**: Sensitive data in `.env` files
- **Input Sanitization**: Headers are parsed safely without code execution
- **HTTPS**: Use HTTPS in production
- **Rate Limiting**: Implement API rate limiting for production

## 📚 Additional Resources

### Documentation
- [NestJS Documentation](https://docs.nestjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Tools & Services
- [Render](https://render.com) - Backend hosting
- [Vercel](https://vercel.com) - Frontend hosting
- [MongoDB Atlas](https://www.mongodb.com/atlas) - Database hosting

### Development Tools
- [Postman](https://www.postman.com/) - API testing
- [VS Code](https://code.visualstudio.com/) - Recommended editor
- [GitHub](https://github.com/) - Version control

### Code Standards
- **TypeScript**: Use strict typing
- **ESLint**: Follow linting rules
- **Prettier**: Use consistent code formatting
- **Testing**: Add tests for new features

## License

This project is built for the Lucid Growth Assignment. All rights reserved.

---

**Built with ❤️ by Sreejith Sreejayan**

*Last updated: January 2025*
