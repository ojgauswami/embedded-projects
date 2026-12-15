# Contributing to Magic IoT Studio

Thank you for your interest in contributing to Magic IoT Studio! This document provides guidelines for contributing.

## Code of Conduct

- Be respectful and inclusive
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites
- Node.js 18+
- Git
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`

### Setup
```bash
git clone https://github.com/ojgauswami/embedded-projects.git
cd embedded-projects/magic-iot-studio-pro
npm install
```

## Development Workflow

### Branch Strategy
- `main` — Production code
- `develop` — Integration branch
- `feature/*` — New features
- `bugfix/*` — Bug fixes
- `hotfix/*` — Critical fixes

### Creating a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### Making Changes
1. Write clean, readable code
2. Add comments for complex logic
3. Follow existing code style
4. Test your changes thoroughly

### Commit Guidelines
Use conventional commits:
- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation
- `style:` — Code style
- `refactor:` — Code refactoring
- `test:` — Adding tests
- `chore:` — Maintenance

Example:
```
feat: add gesture recognition for circle pattern
fix: resolve websocket connection timeout
docs: update installation guide
```

## Coding Standards

### TypeScript
- Use TypeScript for type safety
- Avoid `any` types
- Use interfaces for object shapes
- Add proper type annotations

### React Native
- Use functional components with hooks
- Avoid class components
- Use React.memo for performance optimization
- Use Reanimated for animations

### Naming Conventions
- Components: PascalCase (`DeviceSelection`)
- Functions: camelCase (`detectGesture`)
- Constants: UPPER_SNAKE_CASE (`MAX_RETRIES`)
- Files: kebab-case (`gesture-control.tsx`)

## Pull Request Process

1. Update documentation if needed
2. Ensure all tests pass
3. Update CHANGELOG.md
4. Create pull request with:
   - Clear title and description
   - Reference related issues
   - Screenshots for UI changes
5. Wait for code review

## Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

### Manual Testing
- Test on Android emulator
- Test on iOS simulator
- Test on real devices if possible

## Documentation

- Update README.md for user-facing changes
- Update inline code comments
- Add examples for new features
- Update API documentation

## Areas Where Help is Needed

- iOS testing
- Windows desktop testing
- Documentation improvements
- Translation to other languages
- Performance optimization

## Questions?

Feel free to open an issue for any questions.

---

**Built by ojgauswami — Founder & CEO**
