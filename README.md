# AI Resume Builder

A modern, AI-powered resume builder with multiple professional templates and intelligent content enhancement capabilities.

## Features

- **4 Professional Templates**: Classic, Modern, Minimal, and Minimal Image
- **AI Content Enhancement**: Improve professional summaries and job descriptions
- **PDF Upload & Parse**: Extract data from existing resumes automatically
- **Image Upload**: Profile photos with background removal using ImageKit
- **Project Links**: Clickable project names and GitHub repository integration
- **Real-time Preview**: Live resume preview while editing
- **Public/Private Sharing**: Share resumes with custom links
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

**Frontend:**
- React 18 + Vite
- Redux Toolkit for state management
- Tailwind CSS for styling
- Lucide React for icons
- React Router for navigation

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer for file uploads
- ImageKit for image processing

**AI Integration:**
- OpenAI API / Google Gemini
- PDF-to-Text parsing

## Installation

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- ImageKit account
- OpenAI/Gemini API key

### Setup

1. **Clone repository**
```bash
git clone https://github.com/imranhussain1998/ResumeBuilder.git
cd ResumeBuilder
```

2. **Install dependencies**
```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

3. **Environment Configuration**

Copy example environment files and update with your values:

```bash
# Server environment
cp server/.env.example server/.env

# Client environment  
cp client/.env.example client/.env
```

Update `server/.env` with your actual values:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
OPENAI_API_KEY=your_openai_or_gemini_api_key
```

Update `client/.env` for production:
```env
VITE_BASE_URL=your_backend_deployment_url
```

4. **Run Application**
```bash
# Start backend (terminal 1)
cd server
npm start

# Start frontend (terminal 2)
cd client
npm run dev
```

Access application at `http://localhost:5173`

## Usage

1. **Create Account**: Sign up with email and password
2. **Dashboard**: View, create, or upload existing resumes
3. **Resume Builder**: Fill out sections (Personal Info, Experience, Education, Projects, Skills)
4. **AI Enhancement**: Use AI to improve content quality
5. **Template Selection**: Choose from 4 professional templates
6. **Customization**: Adjust colors and layout
7. **Export/Share**: Download PDF or share with public link

## API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/data` - Get user data

### Resume Management
- `GET /api/users/resumes` - Get user resumes
- `POST /api/resumes/create` - Create new resume
- `PUT /api/resumes/update` - Update resume
- `GET /api/resumes/get/:id` - Get resume by ID
- `DELETE /api/resumes/delete/:id` - Delete resume
- `GET /api/resumes/public/:id` - Get public resume

### AI Features
- `POST /api/ai/enhance-pro-sum` - Enhance professional summary
- `POST /api/ai/enhance-job-desc` - Enhance job description
- `POST /api/ai/upload-resume` - Parse PDF resume

## Project Structure

```
AI-Resume-Builder-main/
├── client/                 # React frontend
│   ├── src/
│   │   ├── component/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── app/            # Redux store
│   │   └── config/         # API configuration
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── config/             # Configuration files
│   └── package.json
└── README.md
```

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variable:
   - `VITE_BASE_URL=your_backend_url`
3. Deploy automatically

### Backend (Render)
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard:
   - `MONGO_URI=your_mongodb_atlas_connection_string`
   - `JWT_SECRET=your_jwt_secret`
   - `IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key`
   - `IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key`
   - `IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint`
   - `OPENAI_API_KEY=your_openai_or_gemini_api_key`
   - `OPENAI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/`
   - `OPENAI_MODEL=gemini-3-flash-preview`
3. Deploy automatically

### Database (MongoDB Atlas)
1. Create cluster on MongoDB Atlas
2. Get connection string
3. Update MONGO_URI in environment variables

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -m 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create Pull Request

## Support

For issues and questions:
- Create an issue on GitHub
- Check existing documentation
- Review troubleshooting section

---

**Note**: This project is for educational and portfolio purposes.stems

**Step 3: Work Experience**
- Add company name, position, dates
- Write job descriptions
- Use AI to enhance descriptions
- Mark current positions

**Step 4: Education**
- Add institution, degree, field of study
- Include graduation dates and GPA
- Support for multiple degrees

**Step 5: Projects**
- Add project names and descriptions
- Include live project links
- Add GitHub repository links
- Showcase your best work

**Step 6: Skills**
- Add technical and soft skills
- Organize by categories
- Highlight key competencies

#### 4. **Template Selection & Customization**
- Choose from 4 professional templates
- Customize accent colors
- Real-time preview updates
- Mobile-responsive design

#### 5. **Sharing & Export**
- Download as high-quality PDF
- Share publicly with custom URL
- Keep resumes private
- Print-friendly formatting

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get User Data
```http
GET /api/users/data
Authorization: Bearer <jwt_token>
```

### Resume Management Endpoints

#### Get User Resumes
```http
GET /api/users/resumes
Authorization: Bearer <jwt_token>
```

#### Create New Resume
```http
POST /api/resumes/create
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Software Developer Resume"
}
```

#### Update Resume
```http
PUT /api/resumes/update
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data

resumeId: "resume_id_here"
resumeData: {"personal_info": {...}, "experience": [...]}
image: [file] (optional)
removeBackground: "yes" (optional)
```

#### Get Resume by ID
```http
GET /api/resumes/get/:resumeId
Authorization: Bearer <jwt_token>
```

#### Get Public Resume
```http
GET /api/resumes/public/:resumeId
```

#### Delete Resume
```http
DELETE /api/resumes/delete/:resumeId
Authorization: Bearer <jwt_token>
```

### AI Enhancement Endpoints

#### Enhance Professional Summary
```http
POST /api/ai/enhance-pro-sum
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "userContent": "Experienced software developer with 5 years..."
}
```

#### Enhance Job Description
```http
POST /api/ai/enhance-job-desc
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "userContent": "Developed web applications using React..."
}
```

#### Upload and Parse Resume
```http
POST /api/ai/upload-resume
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Parsed Resume",
  "resumeText": "Extracted text from PDF..."
}
```

## 🎨 Templates

### Template Features Comparison

| Feature | Classic | Modern | Minimal | Minimal Image |
|---------|---------|---------|---------|---------------|
| Profile Photo | ❌ | ❌ | ❌ | ✅ |
| Color Customization | ✅ | ✅ | ✅ | ✅ |
| Project Links | ✅ | ✅ | ✅ | ✅ |
| GitHub Integration | ✅ | ✅ | ✅ | ✅ |
| ATS Friendly | ✅ | ✅ | ✅ | ✅ |
| Print Optimized | ✅ | ✅ | ✅ | ✅ |

### Template Customization

- **Accent Colors**: Choose from predefined colors or custom hex values
- **Font Styling**: Professional typography optimized for readability
- **Layout**: Responsive design that works on all devices
- **Sections**: Flexible section ordering and visibility

## 🤖 AI Features

### Content Enhancement

#### Professional Summary Enhancement
- **Input**: Basic summary text
- **Output**: ATS-optimized, compelling summary
- **Features**: 
  - Keyword optimization
  - Professional tone
  - Concise formatting
  - Industry-specific language

#### Job Description Enhancement
- **Input**: Basic job responsibilities
- **Output**: Action-oriented, quantified descriptions
- **Features**:
  - Action verbs usage
  - Quantifiable achievements
  - ATS keyword integration
  - Professional formatting

### PDF Resume Parsing

#### Supported Formats
- PDF files up to 10MB
- Text-based PDFs (not scanned images)
- Standard resume layouts

#### Extraction Capabilities
- Personal information
- Work experience with dates
- Education details
- Skills and competencies
- Project information

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

#### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from client directory
cd client
vercel --prod
```

#### Netlify Deployment
```bash
# Build the project
cd client
npm run build

# Deploy dist folder to Netlify
```

### Backend Deployment (Railway/Heroku)

#### Railway Deployment
1. Connect your GitHub repository
2. Set environment variables in Railway dashboard
3. Deploy automatically on push

#### Heroku Deployment
```bash
# Install Heroku CLI
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGO_URI=your_mongo_uri
heroku config:set JWT_SECRET=your_jwt_secret
# ... other environment variables

# Deploy
git push heroku main
```

### Database Deployment (MongoDB Atlas)

1. Create MongoDB Atlas account
2. Create a new cluster
3. Set up database user and network access
4. Get connection string
5. Update MONGO_URI in environment variables

### Environment Variables for Production

```env
# Production Backend (.env)
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/production
JWT_SECRET=super_secure_production_secret
IMAGEKIT_PRIVATE_KEY=production_private_key
IMAGEKIT_PUBLIC_KEY=production_public_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_production_id
OPENAI_API_KEY=production_openai_key

# Production Frontend (.env)
VITE_BASE_URL=https://your-backend-domain.com
```

## 🤝 Contributing

### Development Setup

1. **Fork the Repository**
2. **Create Feature Branch**
```bash
git checkout -b feature/amazing-feature
```

3. **Make Changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test Your Changes**
```bash
# Run backend tests
cd server
npm test

# Run frontend tests
cd client
npm test
```

5. **Commit Changes**
```bash
git commit -m "Add amazing feature"
```

6. **Push to Branch**
```bash
git push origin feature/amazing-feature
```

7. **Create Pull Request**

### Code Style Guidelines

- Use ES6+ features
- Follow React best practices
- Use meaningful variable names
- Add JSDoc comments for functions
- Keep components small and focused
- Use TypeScript for better type safety (future enhancement)

### Reporting Issues

When reporting issues, please include:
- Operating system and version
- Node.js version
- Browser version (for frontend issues)
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

## 🔧 Troubleshooting

### Common Issues

#### Backend Issues

**MongoDB Connection Error**
```
Error: MongoNetworkError: failed to connect to server
```
**Solution**: Check MongoDB connection string and ensure MongoDB is running

**JWT Secret Error**
```
Error: JWT_SECRET is not defined
```
**Solution**: Add JWT_SECRET to your .env file

**ImageKit Configuration Error**
```
Error: ImageKit configuration is missing
```
**Solution**: Verify all ImageKit environment variables are set correctly

#### Frontend Issues

**API Connection Error**
```
Error: Network Error
```
**Solution**: Ensure backend server is running and VITE_BASE_URL is correct

**Build Errors**
```
Error: Module not found
```
**Solution**: Run `npm install` to ensure all dependencies are installed

#### AI Features Issues

**OpenAI API Error**
```
Error: Invalid API key
```
**Solution**: Verify OpenAI API key and check billing status

**PDF Parsing Error**
```
Error: Failed to extract text from PDF
```
**Solution**: Ensure PDF is text-based (not scanned image) and under 10MB

### Performance Optimization

- **Image Optimization**: Use ImageKit transformations
- **Code Splitting**: Implement lazy loading for components
- **Caching**: Add Redis for session management
- **CDN**: Use CDN for static assets
- **Database Indexing**: Add indexes for frequently queried fields

### Security Best Practices

- **Environment Variables**: Never commit .env files
- **API Rate Limiting**: Implement rate limiting for API endpoints
- **Input Validation**: Validate all user inputs
- **CORS Configuration**: Configure CORS properly for production
- **HTTPS**: Use HTTPS in production

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **OpenAI** for AI capabilities
- **ImageKit** for image processing
- **MongoDB** for the database solution
- **Lucide** for beautiful icons

## 📞 Support

If you have any questions or need help:

- 📧 Email: support@ai-resume-builder.com
- 💬 Discord: [Join our community](https://discord.gg/your-discord)
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/AI-Resume-Builder/issues)
- 📖 Documentation: [Full Documentation](https://docs.ai-resume-builder.com)

---

⭐ **Star this repository if you found it helpful!**

🔗 **Share with your network to help others build amazing resumes!**