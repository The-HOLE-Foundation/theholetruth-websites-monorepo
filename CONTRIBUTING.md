# Contributing to HOLE Foundation Monorepo

Thank you for contributing to The HOLE Foundation!

## Development Workflow

1. **Fork the repository** and clone it locally
2. **Create a feature branch**: `git checkout -b feature/my-feature`
3. **Install dependencies**: `pnpm install`
4. **Make your changes** and test locally: `pnpm dev`
5. **Run checks**:
   ```bash
   pnpm type-check
   pnpm lint
   pnpm build
   ```
6. **Commit your changes**: `git commit -m "feat: add my feature"`
7. **Push to your fork**: `git push origin feature/my-feature`
8. **Create a Pull Request**

## Commit Message Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add transparency map interactive features
fix: resolve database connection timeout
docs: update deployment guide
```

## Code Standards

- **TypeScript** - Use TypeScript for all new code
- **ESLint** - Follow project ESLint configuration
- **Prettier** - Format code with `pnpm format`
- **Type Safety** - No `any` types without good reason

## Testing

- Write tests for new features
- Ensure existing tests pass: `pnpm test`
- Test builds locally: `pnpm build`

## Pull Request Guidelines

- Keep PRs focused on a single feature/fix
- Include clear description of changes
- Reference related issues
- Ensure CI checks pass
- Request review from maintainers

## Environment Setup

See [README.md](./README.md) for setup instructions.

## Questions?

Open an issue or contact us at dev@theholefoundation.org

## License

By contributing, you agree that your contributions will be licensed under the project's license.
