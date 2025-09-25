# Burn CLI - burnyourex.games Command Line Interface

A comprehensive CLI client for the burnyourex.games platform with complete functionality, testing capabilities, and admin tools.

## Features

- **Complete Platform Access** - All burnyourex.games and undateable.me functionality
- **User & Admin Authentication** - Support for both user and admin accounts
- **Battle Management** - Create, join, and manage metro area burn battles
- **Profile Operations** - Search, create, rate, and manage profiles
- **End-to-End Testing** - Comprehensive test suite for all functionality
- **Interactive Mode** - User-friendly interactive interface
- **Analytics & Reports** - Platform statistics and insights
- **Content Moderation** - Admin tools for content management

## Installation

```bash
# Clone the repository
cd /Users/ryan/development/burnyourex.games/cli

# Install dependencies
npm install

# Install globally (optional)
npm install -g .
```

## Quick Start

```bash
# Start interactive mode
./burn-cli.js interactive

# Or use specific commands
./burn-cli.js login --username your_username
./burn-cli.js metros --top 10
./burn-cli.js burn --interactive
./burn-cli.js test --all
```

## Commands

### Authentication
```bash
# Login as user
burn-cli login --username john_doe --password secret

# Login as admin
burn-cli login --admin --username admin_user

# Check current user
burn-cli whoami

# Logout
burn-cli logout
```

### Metro Areas & Battles
```bash
# List metro areas
burn-cli metros
burn-cli metros --florida
burn-cli metros --search "florida"
burn-cli metros --top 5

# Battle management
burn-cli battles --list
burn-cli battles --create new-york los-angeles
burn-cli battles --join battle_id_123
burn-cli battles --stats battle_id_123
```

### Burn Submissions
```bash
# Interactive burn submission
burn-cli burn --interactive

# Direct submission
burn-cli burn --title "My Ex Story" --category cheating --metro new-york --story "Long story here..."
```

### Profile Management
```bash
# Search profiles
burn-cli profile --search "john"

# View profile details
burn-cli profile --view 123

# Rate a profile
burn-cli profile --rate 123 8

# Create new profile report
burn-cli profile --create
```

### Testing
```bash
# Run all tests
burn-cli test --all

# Run specific test types
burn-cli test --unit
burn-cli test --integration
burn-cli test --e2e
burn-cli test --stress

# Verbose output
burn-cli test --all --verbose
```

### Admin Commands (Requires Admin Login)
```bash
# User management
burn-cli admin --users
burn-cli admin --ban user_id_123
burn-cli admin --stats

# Content moderation
burn-cli admin --moderate content_id_456
burn-cli admin --reports
burn-cli admin --delete profile_id_789
```

### Analytics
```bash
# Platform analytics
burn-cli analytics --summary
burn-cli analytics --metros
burn-cli analytics --trends
burn-cli analytics --ratings
```

### Configuration
```bash
# View configuration
burn-cli config --list

# Set configuration values
burn-cli config --set apiUrl https://undateable.me
burn-cli config --set defaultMetro new-york

# Reset to defaults
burn-cli config --reset
```

## Interactive Mode

Start interactive mode for a guided experience:

```bash
burn-cli interactive
```

The interactive mode provides:
- Menu-driven navigation
- Step-by-step guidance
- Input validation
- Real-time feedback
- Error handling

## Testing

### Test Categories

1. **Unit Tests** - Component and function testing
   - Metro area configuration
   - Burn score calculation
   - Battle matching algorithms
   - Input validation

2. **Integration Tests** - API and service integration
   - Authentication flows
   - Profile CRUD operations
   - Battle operations
   - Analytics retrieval

3. **End-to-End Tests** - Complete workflows
   - User registration flow
   - Complete battle workflow
   - Admin moderation workflow
   - Cross-platform integration

4. **Stress Tests** - Performance and scalability
   - Concurrent user load
   - Battle scale testing
   - Rate limiting
   - Memory usage

### Running Tests

```bash
# All tests with summary
npm test

# Individual test categories
npm run test:unit
npm run test:integration
npm run test:e2e
npm run test:stress

# Verbose output for debugging
burn-cli test --all --verbose
```

## Configuration

The CLI stores configuration in `~/.burn-cli-config.json`:

```json
{
  "apiUrl": "https://undateable.me",
  "burnApiUrl": "https://undateable.me/burn-api",
  "gameApiUrl": "http://localhost:3000/api",
  "timeout": 10000,
  "defaultMetro": null,
  "theme": "default",
  "verbose": false,
  "autoUpdate": true
}
```

Session data is stored in `~/.burn-cli-session.json` (automatically managed).

## Metro Areas

The CLI supports all major US metropolitan areas plus special Florida locations:

### Major Metro Areas (30+)
- New York, Los Angeles, Chicago, Dallas, Houston
- Washington DC, Miami, Philadelphia, Atlanta, Boston
- Phoenix, San Francisco, Detroit, Seattle, Minneapolis
- And many more...

### Special Florida Metro
- **St. Augustine - Daytona Beach Metro** (includes St. Augustine, Daytona Beach, Ormond Beach, Port Orange)

## API Integration

Integrates with undateable.me APIs:
- **Profile API** - Search, create, and manage profiles
- **Burn API** - Submit and manage burn stories
- **Analytics API** - Platform statistics and insights
- **Authentication API** - User and admin login
- **Admin APIs** - Content moderation and management

## Error Handling

The CLI provides comprehensive error handling:
- Network connectivity issues
- Authentication failures
- Rate limiting responses
- Invalid input validation
- API error responses

## Security Features

- **JWT Token Management** - Automatic token refresh
- **Session Security** - Secure session storage
- **Input Validation** - Comprehensive input sanitization
- **Admin Access Control** - Role-based permissions
- **Rate Limit Compliance** - Respects API rate limits

## Development

### Project Structure
```
cli/
├── burn-cli.js           # Main CLI entry point
├── package.json          # Dependencies and scripts
├── src/
│   ├── BurnCLIClient.js  # Core client functionality
│   ├── UserCommands.js   # User command implementations
│   ├── AdminCommands.js  # Admin command implementations
│   └── TestRunner.js     # Test execution engine
└── README.md            # Documentation
```

### Adding New Commands

1. Add command definition in `burn-cli.js`
2. Implement functionality in appropriate command class
3. Add tests in `TestRunner.js`
4. Update documentation

### Testing Your Changes

```bash
# Run comprehensive test suite
npm test

# Test specific functionality
burn-cli test --unit --verbose

# Test in interactive mode
burn-cli interactive
```

## Support

For issues, bugs, or feature requests:
1. Check the interactive help: `burn-cli interactive`
2. Run diagnostics: `burn-cli test --all`
3. Check configuration: `burn-cli config --list`
4. Review logs in verbose mode: `burn-cli --verbose [command]`

## Examples

### Complete Workflow Example

```bash
# 1. Login
burn-cli login --username myuser

# 2. Check available metros
burn-cli metros --florida

# 3. Submit a burn
burn-cli burn --interactive

# 4. Join a battle
burn-cli battles --list
burn-cli battles --join battle_xyz_123

# 5. Check results
burn-cli analytics --summary
```

### Admin Workflow Example

```bash
# 1. Login as admin
burn-cli login --admin --username admin_user

# 2. Check platform stats
burn-cli admin --stats

# 3. Review reported content
burn-cli admin --reports

# 4. Moderate content
burn-cli admin --moderate content_456

# 5. Manage users
burn-cli admin --users
```

### Testing Workflow Example

```bash
# 1. Run all tests
burn-cli test --all

# 2. Check specific failures
burn-cli test --unit --verbose

# 3. Stress test the system
burn-cli test --stress

# 4. Validate configuration
burn-cli config --list
```