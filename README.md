# BurnYourEx.games 🔥

A gamified platform for documenting and competing with toxic dating experiences, integrated with [undateable.me](https://undateable.me).

## 🎮 What is BurnYourEx.games?

BurnYourEx.games transforms the process of documenting problematic dating experiences into an engaging, competitive game. Players submit "burns" (stories about toxic exes) and compete in metro area battles to determine which city has the worst dating scene.

## ✨ Features

### 🏆 **Metro Battles**
- **City vs City Competitions**: Metro areas compete against each other in week-long battles
- **Population-Based Scoring**: Larger metros get scoring bonuses (up to 2x for mega cities)
- **Real-Time Leaderboards**: Track your city's performance against others
- **Seasonal Championships**: 90-day seasons with special rewards

### 🔥 **Burn System**
- **Story Submission**: Share your toxic dating experiences with the community
- **Category-Based Scoring**: Different burn types have different point values:
  - Ghosting: 10 points (1.2x multiplier)
  - Catfishing: 25 points (2.0x multiplier)
  - Inappropriate Behavior: 15 points (1.5x multiplier)
  - Cheating: 30 points (2.5x multiplier)
  - Abusive: 50 points (3.0x multiplier)
  - Lying: 20 points (1.8x multiplier)
  - Manipulation: 35 points (2.3x multiplier)
  - Financial Abuse: 40 points (2.8x multiplier)

### 🎯 **Scoring & Rewards**
- **Dynamic Scoring**: Points based on burn category, community votes, and evidence
- **Metro Bonuses**: Special bonuses for certain metro areas (e.g., St. Augustine-Daytona gets 1.3x)
- **Battle Rewards**: Credits, badges, and titles for winners and participants
- **Achievement System**: Unlock achievements and track your progress

### 🔗 **Undateable.me Integration**
- **Cross-Platform Sessions**: Seamless login between platforms
- **Profile Data Sync**: Import dating profile reports from undateable.me
- **Premium Features**: Enhanced scoring for premium undateable.me subscribers
- **Background Check Integration**: Verify stories with criminal background data

## 🏗️ Technical Stack

### Frontend
- **React 18** with modern hooks
- **Vite** for fast development and builds
- **Framer Motion** for smooth animations
- **Styled Components** for dynamic styling
- **React Router** for navigation
- **React Hot Toast** for notifications

### Backend Integration
- **Axios** for API communication
- **JWT Authentication** with refresh tokens
- **Rate Limiting** based on subscription tiers
- **Real-time Updates** via API polling

### Development Tools
- **ESLint** for code quality
- **Vitest** for testing
- **TypeScript** support ready

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Access to undateable.me API

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/burnyourex.games.git
   cd burnyourex.games
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally  
- `npm run lint` - Run ESLint
- `npm run test` - Run tests with Vitest

## 🌍 Metro Areas & Battles

### Supported Metro Areas
The platform supports major metro areas across the US, with special scoring bonuses:

- **Mega Metros** (>6M population): 2.0x bonus
- **Large Metros** (3M-6M population): 1.5x bonus  
- **Medium Metros** (1M-3M population): 1.2x bonus
- **Small Metros** (<1M population): 1.0x bonus

### Battle Mechanics
- **Duration**: 7 days per battle (configurable)
- **Participation**: Must be from competing metro areas
- **Scoring**: Based on burn quality, votes, and evidence
- **Rewards**: Scale with combined metro population

## 🔧 API Integration

### Undateable.me Endpoints
```javascript
// Core endpoints
const API_ENDPOINTS = {
  profiles: '/api/profiles.php',
  burns: '/burn-api/burn.php',
  subscriptions: '/api/subscriptions.php',
  auth: '/api/auth.php'
};
```

### Rate Limiting
- **Basic Tier**: 100 requests/hour
- **Premium Tier**: 200 requests/hour  
- **Professional Tier**: 300 requests/hour

### Authentication
Uses JWT tokens from undateable.me with automatic refresh handling.

## 🎨 UI Components

### Game Elements
- **Burn Cards**: Display user stories with voting and evidence
- **Battle Arena**: Live battle interface with real-time scores
- **Leaderboards**: Metro rankings and player statistics
- **Achievement Gallery**: Badges, titles, and rewards display

### Visual Effects
- **Confetti Animations**: Celebrate victories and achievements
- **Smooth Transitions**: Framer Motion powered interactions
- **Responsive Design**: Mobile-first approach
- **Theme System**: Customizable UI themes

## 📊 Scoring Algorithm

```javascript
// Simplified scoring formula
function calculateBurnScore(burnData, metro) {
  let score = categoryPoints * (rating/10) * categoryMultiplier;
  score += (votesUp - votesDown) * 2;
  score += evidenceCount * 5;
  score *= getMetroBonus(metro);
  return Math.round(score);
}
```

## 🏆 Achievements & Rewards

### Battle Achievements
- **Battle Victor**: Win a metro battle
- **Battle Participant**: Participate in any battle
- **Metro Champion**: Win multiple battles for your metro
- **Season Winner**: Top scorer in seasonal championship

### Scoring Achievements  
- **First Burn**: Submit your first story
- **Community Favorite**: Receive high community votes
- **Evidence Expert**: Provide substantial evidence
- **Serial Burner**: Submit multiple burns

## 🔒 Privacy & Safety

### Data Protection
- **Anonymous Submission**: Optional anonymous burn posting
- **Data Encryption**: Secure transmission of sensitive data
- **GDPR Compliance**: European privacy regulations compliance
- **Right to Delete**: Users can delete their content anytime

### Content Moderation
- **Community Voting**: Democratic content quality control
- **Report System**: Flag inappropriate content
- **Automated Filtering**: Basic content screening
- **Human Review**: Manual review for sensitive content

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Write tests for new features
- Update documentation as needed
- Ensure responsive design compatibility

## 📱 Mobile Support

- **Progressive Web App** (PWA) ready
- **Touch-Friendly Interface** for mobile devices
- **Offline Capabilities** for basic functionality
- **Push Notifications** for battle updates (planned)

## 🔮 Roadmap

### Upcoming Features
- [ ] Mobile app (React Native)
- [ ] Push notifications for battle updates
- [ ] Advanced analytics dashboard
- [ ] Social sharing integration
- [ ] Video evidence support
- [ ] AI-powered story verification
- [ ] International metro area support
- [ ] Tournament bracket system

### Long-term Goals
- [ ] Machine learning for fake story detection
- [ ] Integration with other dating platforms
- [ ] Dating safety education content
- [ ] Anonymous counseling referrals
- [ ] Data insights and reports

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Website**: [burnyourex.games](https://burnyourex.games)
- **Email**: support@burnyourex.games
- **Issues**: [GitHub Issues](https://github.com/yourusername/burnyourex.games/issues)
- **Undateable.me**: [undateable.me](https://undateable.me)

## 🙏 Acknowledgments

- **Undateable.me Team** for API integration and partnership
- **React Community** for amazing tools and libraries
- **Beta Testers** for feedback and bug reports
- **Metro Area Data** from US Census Bureau

---

**⚠️ Disclaimer**: This platform is for entertainment and community support purposes. All user-generated content represents individual experiences and opinions. Please use responsibly and consider professional help for serious relationship issues.

**🔥 Ready to burn your ex? Let the games begin!**