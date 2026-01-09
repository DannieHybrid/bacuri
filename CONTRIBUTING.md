# Contributing to Bacuri

Thank you for your interest in contributing to Bacuri!

## Development Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Code Style

- Use TypeScript strict mode
- Follow existing code patterns
- Add comments for complex logic
- Keep functions focused and small

## Testing

- Test all 12 features work together
- Test with real Movement Network contracts
- Verify security scanner catches issues
- Ensure UI is responsive and accessible

## Integration Points

When integrating with Movement Network:

1. Update `transactionSimulator.ts` with actual MoveVM execution
2. Update `contractService.ts` to fetch real contract metadata
3. Update state capture functions to use Movement Network RPC
4. Test with deployed contracts on Movement Network

## Feature Priorities

For hackathon submission:
- Ensure all 12 features are functional
- Focus on demo-ability and visual impact
- Make security insights clear and actionable
- Optimize for judge comprehension
