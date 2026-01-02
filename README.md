# GitHub Actions Practice Project

A hands-on project to learn and practice GitHub Actions workflows, CI/CD concepts, and automation.

## Project Overview

This is a simple Node.js calculator application with tests. It's designed to help you practice various GitHub Actions features and concepts.

## Prerequisites

- Node.js (v18 or higher)
- Git
- A GitHub account

## Getting Started

1. **Fork this repository** to your own GitHub account
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/github-actions-practice.git
   cd github-actions-practice
   ```

3. **Install dependencies that the Node.js applicatoin needs**:
   ```bash
   npm install
   ```

4. **Run tests locally | npm looks inside package.json for a script named test: "jest" and executes it**:
   ```bash
   npm test
   ```

5. **Push to GitHub** to trigger workflows:
   ```bash
   git push origin main
   ```

## Available Workflows

This project includes several GitHub Actions workflows to practice with:

### 1. CI Pipeline (`.github/workflows/ci.yml`)
- **Triggers**: Push to `main`/`develop` branches, Pull Requests to `main`
- **What it does**: Runs tests and linting on multiple Node.js versions
- **Practice with**: Matrix builds, caching, testing automation

### 2. Scheduled Tests (`.github/workflows/scheduled.yml`)
- **Triggers**: Daily at 2:00 AM UTC, Manual trigger
- **What it does**: Runs tests with coverage reports
- **Practice with**: Cron schedules, workflow_dispatch

### 3. Manual Workflow (`.github/workflows/manual.yml`)
- **Triggers**: Manual only (workflow_dispatch)
- **What it does**: Simulates deployment with custom inputs
- **Practice with**: Workflow inputs, environment selection

### 4. Release Workflow (`.github/workflows/release.yml`)
- **Triggers**: Push of version tags (e.g., `v1.0.0`)
- **What it does**: Builds and creates release notes
- **Practice with**: Tag-based triggers, releases

## Practice Exercises

### Beginner Level

1. **Trigger the CI workflow**
   - Make a small change to `src/index.js`
   - Commit and push to see the workflow run
   - Check the Actions tab on GitHub

2. **Run manual workflow**
   - Go to Actions → Manual Workflow → Run workflow
   - Try different environment and log-level combinations

3. **Create a failing test**
   - Modify a test in `src/index.test.js` to fail
   - Push and observe the workflow failure
   - Fix it and watch it pass

4. **Add a new function**
   - Add a new math function to `src/index.js`
   - Write tests for it in `src/index.test.js`
   - Push and verify tests run automatically

### Intermediate Level

5. **Modify the CI workflow**
   - Add another Node.js version to the matrix (e.g., 16.x)
   - Add a step to display the Node.js version
   - Add environment variables to your workflow

6. **Create a pull request workflow**
   - Create a new branch
   - Make changes and open a PR
   - Observe how the CI workflow runs on PRs

7. **Add job dependencies**
   - Modify `ci.yml` so the lint job only runs if test passes
   - Use the `needs` keyword

8. **Add artifacts**
   - Generate a test coverage report
   - Upload it as an artifact using `actions/upload-artifact`

### Advanced Level

9. **Add conditional steps**
   - Add a step that only runs on the `main` branch
   - Add a step that only runs on pull requests
   - Use `if` conditionals

10. **Create a custom action**
    - Create a composite action in `.github/actions/`
    - Use it in one of your workflows

11. **Add secrets and environment variables**
    - Add a secret in GitHub repository settings
    - Use it in a workflow (e.g., API key simulation)
    - Add environment protection rules

12. **Set up a deployment workflow**
    - Create separate jobs for different environments
    - Add approval gates using environments
    - Implement a rollback mechanism

13. **Create a release with changelog**
    - Modify `release.yml` to generate a changelog
    - Create a tag and push it to trigger the workflow
    - Use `actions/create-release` action

14. **Add workflow badges**
    - Add status badges to this README
    - Badge format: `![CI](https://github.com/USERNAME/REPO/workflows/CI%20Pipeline/badge.svg)`

## Workflow Trigger Reference

```yaml
# On push to specific branches
on:
  push:
    branches: [ main ]

# On pull request
on:
  pull_request:
    branches: [ main ]

# On schedule (cron)
on:
  schedule:
    - cron: '0 2 * * *'

# Manual trigger with inputs
on:
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment'
        required: true

# On tag push
on:
  push:
    tags:
      - 'v*'
```

## Common GitHub Actions

- `actions/checkout@v4` - Check out repository code
- `actions/setup-node@v4` - Set up Node.js environment
- `actions/upload-artifact@v4` - Upload artifacts
- `actions/download-artifact@v4` - Download artifacts
- `actions/cache@v4` - Cache dependencies

## Useful Commands

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run linter
npm run lint

# Run the application
npm start

# Create a git tag (for release workflow)
git tag v1.0.0
git push origin v1.0.0
```

## Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Workflow Syntax](https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions)
- [GitHub Actions Marketplace](https://github.com/marketplace?type=actions)

## Challenge Ideas

1. Set up a workflow that comments on PRs with test results
2. Create a workflow that runs only when specific files change
3. Implement a matrix strategy with different operating systems
4. Set up automatic version bumping
5. Create a workflow that deploys to GitHub Pages
6. Add security scanning to your CI pipeline
7. Set up automatic dependency updates with Dependabot
8. Create a workflow that sends notifications (Slack, Discord, Email)

## License

MIT

## Contributing

Feel free to experiment and modify any part of this project. That's what it's here for!
