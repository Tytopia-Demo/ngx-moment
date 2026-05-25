# Threat Model: ngx-moment

## Overview

### Service Purpose
ngx-moment is an Angular library that provides moment.js pipes for date and time formatting, manipulation, and display within Angular applications. The library serves as a wrapper around moment.js functionality, exposing various pipes (filters) that can be used directly in Angular templates to format dates, calculate time differences, perform date arithmetic, and display relative time strings.

### Service Scope
- **In Scope**: 
  - Angular pipe implementations for moment.js date/time operations
  - Date parsing, formatting, and manipulation through declarative pipes
  - Timezone conversions and UTC operations
  - Locale-specific date formatting
  - Relative time calculations (time ago, calendar, duration)
  - Date comparison operations (isBefore, isAfter)
  - Module configuration and dependency injection

- **Out of Scope**:
  - Backend services or API endpoints
  - Direct data storage or persistence
  - User authentication or authorization
  - Network communication
  - Server-side rendering security concerns (though SSR compatibility is considered)

### Technology Stack
- **Framework**: Angular (v7.0.0+)
- **Language**: TypeScript
- **Primary Dependency**: moment.js (^2.19.3)
- **Build Tool**: ng-packagr (Angular library builder)
- **Testing**: Jest with jest-preset-angular
- **Distribution**: NPM package registry

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Angular Application                          │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    Component Templates                        │  │
│  │                                                                │  │
│  │  {{ dateValue | amTimeAgo }}                                  │  │
│  │  {{ dateValue | amDateFormat:'YYYY-MM-DD' }}                 │  │
│  │  {{ dateValue | amCalendar }}                                 │  │
│  └───────────────────────┬──────────────────────────────────────┘  │
│                          │ Date/Time Input Data                     │
│                          ▼                                           │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                     ngx-moment Pipes                          │  │
│  │                                                                │  │
│  │  • TimeAgoPipe         • DateFormatPipe                       │  │
│  │  • CalendarPipe        • ParsePipe                            │  │
│  │  • DurationPipe        • AddPipe/SubtractPipe                 │  │
│  │  • DifferencePipe      • LocalePipe                           │  │
│  │  • UtcPipe/LocalPipe   • IsBeforePipe/IsAfterPipe            │  │
│  │  • FromUnixPipe        • ParseZonePipe                        │  │
│  └───────────────────────┬──────────────────────────────────────┘  │
│                          │ Transform Operations                     │
│                          ▼                                           │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                      moment.js Library                        │  │
│  │                                                                │  │
│  │  • Date parsing and validation                                │  │
│  │  • Date formatting and localization                           │  │
│  │  • Date arithmetic and manipulation                           │  │
│  │  • Timezone conversions                                       │  │
│  └───────────────────────┬──────────────────────────────────────┘  │
│                          │ Formatted Output                         │
│                          ▼                                           │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    Rendered DOM Output                        │  │
│  │                                                                │  │
│  │  Display: "2 hours ago", "January 24, 2016", etc.           │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘

External Data Sources:
┌──────────────────┐
│  User Input      │──────► Date values from forms, APIs, databases
│  Component Data  │        passed to pipes for transformation
└──────────────────┘

┌──────────────────┐
│  Locale Files    │──────► moment.js locale definitions loaded
│  (moment/locale) │        dynamically for internationalization
└──────────────────┘
```

## Dependencies

### External Libraries
1. **moment.js** (^2.19.3) - Peer dependency
   - Date/time parsing, formatting, and manipulation
   - Timezone and locale support
   - Core functionality provider
   - **Security Note**: Known vulnerabilities in older versions; must be kept updated

### Development Dependencies
1. **@angular/core** (^13.1.0) - Angular framework core
2. **@angular/common** (^13.1.0) - Angular common utilities
3. **TypeScript** (~4.4.4) - Type-safe JavaScript compilation
4. **ng-packagr** (^13.1.1) - Angular library packaging
5. **Jest** (^27.4.5) - Testing framework
6. **RxJS** (^7.4.0) - Reactive programming library
7. **Zone.js** (~0.11.4) - Angular change detection

### Infrastructure Dependencies
1. **NPM Registry** - Package distribution and installation
2. **Build Pipeline** - CI/CD for testing and publishing
3. **Git/GitHub** - Source code repository and version control
4. **Node.js** - Development and build environment

## Entry Points

### 1. Angular Module Import
- **Description**: Application imports MomentModule into NgModule
- **Input**: Module configuration (NgxMomentOptions)
- **Authentication**: None (public API)
- **Trust Level**: Application Developer (Medium)

### 2. Pipe Transform Methods
- **Description**: Date/time values passed to pipe transform() methods
- **Input Types**:
  - Date objects
  - ISO 8601 date strings
  - Unix timestamps
  - moment.js objects
  - Custom formatted date strings
- **Authentication**: None (data from application context)
- **Trust Level**: Application Data (Low to Medium)

### 3. Locale Loading
- **Description**: Dynamic locale imports from moment.js
- **Input**: Locale identifier strings (e.g., 'en', 'de', 'fr')
- **Authentication**: None
- **Trust Level**: Application Developer (Medium)

### 4. Configuration Options
- **Description**: NgxMomentOptions provided via forRoot()
- **Input**: Configuration object with relativeTimeThresholdOptions
- **Authentication**: None
- **Trust Level**: Application Developer (Medium)

### 5. User-Controlled Format Strings
- **Description**: Format patterns passed to pipes (e.g., 'YYYY-MM-DD')
- **Input**: Format strings, locales, parsing patterns
- **Authentication**: None
- **Trust Level**: Application Developer (Medium), potentially User Data (Low) if dynamic

## Exit Points

### 1. DOM Rendering
- **Description**: Formatted date/time strings rendered in HTML templates
- **Output**: Text strings displayed to users
- **Sanitization**: Angular's built-in XSS protection via template binding
- **Trust Level**: Application Data (Medium)

### 2. Component Properties
- **Description**: Transformed values returned to component logic
- **Output**: Formatted strings, boolean comparison results
- **Trust Level**: Application Data (Medium)

### 3. Angular Change Detection
- **Description**: Pipe triggers change detection cycles
- **Output**: UI update signals
- **Trust Level**: Framework Internal (High)

### 4. Console/Logging (Error Cases)
- **Description**: Invalid date handling may log errors
- **Output**: Error messages with input data
- **Trust Level**: Development/Debugging (Low)

## Assets

### 1. Application Data Integrity
- **Description**: Correct date/time display throughout the application
- **Value**: High - Incorrect dates could lead to business logic errors
- **Owner**: Application using the library

### 2. User Trust
- **Description**: User confidence in displayed temporal information
- **Value**: High - Incorrect time displays erode user trust
- **Owner**: End users and application developers

### 3. Source Code
- **Description**: Library implementation code
- **Value**: Medium - Open source, but integrity matters
- **Owner**: Library maintainers and contributors

### 4. NPM Package Distribution
- **Description**: Published package on NPM registry
- **Value**: High - Compromised package affects all downstream users
- **Owner**: Package maintainers

### 5. Locale Data
- **Description**: Internationalization strings and formatting rules
- **Value**: Medium - Incorrect locale data causes display issues
- **Owner**: moment.js and library users

### 6. Build Artifacts
- **Description**: Compiled JavaScript bundles
- **Value**: Medium - Integrity affects distribution
- **Owner**: Build system and maintainers

## Trust Levels

### 1. Library Maintainers (High Trust)
- **Access**: Full repository access, publishing rights
- **Privileges**: Code changes, release management, NPM publishing
- **Responsibilities**: Security updates, code review, vulnerability management

### 2. Application Developers (Medium Trust)
- **Access**: Import and use library in their applications
- **Privileges**: Configuration, pipe usage, version selection
- **Responsibilities**: Keep dependencies updated, validate inputs, proper integration

### 3. End Users (Low Trust)
- **Access**: View rendered output only
- **Privileges**: None (indirect interaction through application)
- **Responsibilities**: None

### 4. Dependencies (Variable Trust)
- **moment.js (Medium Trust)**: Well-established but has had vulnerabilities
- **Angular Framework (High Trust)**: Enterprise-supported, strong security track record
- **NPM Registry (Medium Trust)**: Package integrity concerns, supply chain risks

### 5. Build Environment (High Trust)
- **Access**: Build and test execution
- **Privileges**: Code compilation, dependency installation
- **Responsibilities**: Secure build pipeline, dependency verification

## STRIDE Threat List

### Spoofing Threats

#### S1: Malicious NPM Package Impersonation
- **Description**: Attacker publishes similarly-named package (typosquatting) to trick users into installing malicious version
- **Impact**: High - Code execution in developer environment and potential deployment to production
- **Likelihood**: Medium
- **Affected Component**: NPM package distribution
- **CVSS**: 8.1 (High)

#### S2: Compromised Maintainer Account
- **Description**: Attacker gains access to NPM account with publish permissions
- **Impact**: Critical - Malicious code distributed to all users
- **Likelihood**: Low
- **Affected Component**: Package publishing pipeline
- **CVSS**: 9.0 (Critical)

#### S3: Source Code Repository Compromise
- **Description**: Unauthorized access to GitHub repository
- **Impact**: High - Malicious code introduced into codebase
- **Likelihood**: Low
- **Affected Component**: Git repository
- **CVSS**: 7.5 (High)

### Tampering Threats

#### T1: Man-in-the-Middle Package Installation
- **Description**: Attacker intercepts npm install and serves malicious package
- **Impact**: High - Compromised library in application
- **Likelihood**: Low (mitigated by npm's HTTPS and integrity checks)
- **Affected Component**: Package installation process
- **CVSS**: 7.3 (High)

#### T2: Prototype Pollution via Date Input
- **Description**: Malicious input exploits JavaScript prototype pollution through moment.js
- **Impact**: Medium - Application behavior modification
- **Likelihood**: Low (requires specific vulnerable patterns)
- **Affected Component**: Pipe transform methods
- **CVSS**: 6.1 (Medium)

#### T3: Build Artifact Modification
- **Description**: Compiled JavaScript files modified between build and deployment
- **Impact**: High - Malicious code in production
- **Likelihood**: Low
- **Affected Component**: Build pipeline
- **CVSS**: 7.8 (High)

#### T4: Dependency Confusion Attack
- **Description**: Internal package name collision with public registry
- **Impact**: High - Wrong package installed
- **Likelihood**: Low
- **Affected Component**: Package resolution
- **CVSS**: 7.0 (High)

### Repudiation Threats

#### R1: Unaudited Package Updates
- **Description**: Package updates without audit trail or verification
- **Impact**: Medium - Difficulty tracking malicious changes
- **Likelihood**: Medium
- **Affected Component**: Version management
- **CVSS**: 5.3 (Medium)

#### R2: Anonymous Contributions
- **Description**: Code contributions without proper attribution or vetting
- **Impact**: Medium - Malicious code source unclear
- **Likelihood**: Low (GitHub tracks all contributions)
- **Affected Component**: Pull request process
- **CVSS**: 4.3 (Medium)

### Information Disclosure Threats

#### ID1: Sensitive Date Information Leakage
- **Description**: Date values containing sensitive information rendered in logs or error messages
- **Impact**: Low - Potential PII or business information exposure
- **Likelihood**: Medium
- **Affected Component**: Error handling, console output
- **CVSS**: 4.3 (Medium)

#### ID2: Timezone Information Disclosure
- **Description**: User timezone inadvertently exposed through date formatting
- **Impact**: Low - Minor privacy concern
- **Likelihood**: High
- **Affected Component**: Locale and timezone pipes
- **CVSS**: 3.1 (Low)

#### ID3: Source Map Exposure
- **Description**: Source maps in production reveal implementation details
- **Impact**: Low - Code structure exposed
- **Likelihood**: Medium (depends on build configuration)
- **Affected Component**: Build output
- **CVSS**: 3.7 (Low)

#### ID4: Dependency Vulnerability Disclosure
- **Description**: Known vulnerabilities in moment.js or other dependencies
- **Impact**: Variable - Depends on specific vulnerability
- **Likelihood**: Medium
- **Affected Component**: Third-party dependencies
- **CVSS**: 5.0-9.0 (Variable)

### Denial of Service Threats

#### DOS1: Regular Expression DoS (ReDoS)
- **Description**: Malicious date format strings cause catastrophic backtracking
- **Impact**: Medium - Application slowdown or hang
- **Likelihood**: Low (moment.js has protections)
- **Affected Component**: Format parsing
- **CVSS**: 5.3 (Medium)

#### DOS2: Memory Exhaustion via Timer Accumulation
- **Description**: TimeAgoPipe creates excessive timers without cleanup
- **Impact**: Medium - Browser memory exhaustion
- **Likelihood**: Low (timers are cleaned up on destroy)
- **Affected Component**: TimeAgoPipe timer management
- **CVSS**: 4.3 (Medium)

#### DOS3: Infinite Loop in Date Calculation
- **Description**: Invalid date inputs cause infinite loops in pipe logic
- **Impact**: Medium - Application freeze
- **Likelihood**: Low
- **Affected Component**: Pipe transform methods
- **CVSS**: 5.0 (Medium)

#### DOS4: Change Detection Storm
- **Description**: Impure pipes trigger excessive change detection cycles
- **Impact**: Medium - Performance degradation
- **Likelihood**: Medium
- **Affected Component**: Angular change detection with impure pipes
- **CVSS**: 4.0 (Medium)

### Elevation of Privilege Threats

#### EOP1: Code Injection via Format String
- **Description**: Malicious format strings execute arbitrary code
- **Impact**: Critical - Application compromise
- **Likelihood**: Very Low (moment.js format strings are not executable)
- **Affected Component**: Format parsing
- **CVSS**: 8.8 (High if possible)

#### EOP2: Locale File Code Execution
- **Description**: Malicious locale files execute code when loaded
- **Impact**: High - Developer environment compromise
- **Likelihood**: Very Low
- **Affected Component**: Dynamic locale imports
- **CVSS**: 7.5 (High if possible)

#### EOP3: Supply Chain Attack via Dependencies
- **Description**: Compromised dependency gains elevated privileges
- **Impact**: Critical - Full application access
- **Likelihood**: Low
- **Affected Component**: Dependency tree
- **CVSS**: 9.0 (Critical)

#### EOP4: npm Script Exploitation
- **Description**: Malicious npm lifecycle scripts execute during install
- **Impact**: High - Developer machine compromise
- **Likelihood**: Low
- **Affected Component**: package.json scripts
- **CVSS**: 7.8 (High)

## Countermeasures

### Supply Chain Security

#### C1: NPM Package Verification
- **Countermeasure**: Implement package signing and verification
- **Implementation**: 
  - Enable npm audit in CI/CD pipeline
  - Use package-lock.json for deterministic builds
  - Verify package checksums
  - Monitor for typosquatting attempts
- **Addresses**: S1, T1, T4
- **Status**: Partially Implemented

#### C2: Multi-Factor Authentication
- **Countermeasure**: Require MFA for all maintainer accounts
- **Implementation**:
  - Enable 2FA on npm account
  - Enable 2FA on GitHub account
  - Use hardware security keys where possible
- **Addresses**: S2, S3
- **Status**: Recommended

#### C3: Dependency Scanning
- **Countermeasure**: Automated vulnerability scanning of dependencies
- **Implementation**:
  - Integrate Dependabot or Snyk
  - Regular dependency updates
  - Automated security patch application
  - Monitor moment.js security advisories
- **Addresses**: ID4, EOP3
- **Status**: Partially Implemented (npm audit)

#### C4: Code Signing and Integrity
- **Countermeasure**: Sign releases and verify build integrity
- **Implementation**:
  - Implement Subresource Integrity (SRI) for CDN distribution
  - GPG sign git tags for releases
  - Use verified commits
- **Addresses**: T3, S3
- **Status**: Not Implemented

### Input Validation and Sanitization

#### C5: Input Validation
- **Countermeasure**: Validate date inputs before processing
- **Implementation**:
  - Type checking for date inputs
  - Range validation for reasonable dates
  - Reject malformed inputs early
  - Document expected input formats
- **Addresses**: T2, DOS1, DOS3
- **Status**: Partially Implemented

#### C6: Format String Whitelisting
- **Countermeasure**: Limit allowed format strings to safe patterns
- **Implementation**:
  - Document safe format patterns
  - Warn about dynamic format strings from user input
  - Provide predefined format constants
- **Addresses**: EOP1, DOS1
- **Status**: Documentation Needed

#### C7: Locale Validation
- **Countermeasure**: Validate locale identifiers before loading
- **Implementation**:
  - Whitelist known locales
  - Validate locale format
  - Handle load failures gracefully
- **Addresses**: EOP2
- **Status**: Partially Implemented

### Data Protection

#### C8: Sensitive Data Handling
- **Countermeasure**: Minimize sensitive information in date objects
- **Implementation**:
  - Document data privacy considerations
  - Avoid logging full date objects in errors
  - Sanitize error messages
  - Consider timezone privacy implications
- **Addresses**: ID1, ID2
- **Status**: Documentation Needed

#### C9: Error Message Sanitization
- **Countermeasure**: Sanitize error messages to prevent information leakage
- **Implementation**:
  - Generic error messages for production
  - Detailed errors only in development
  - No user input echoed in errors
- **Addresses**: ID1
- **Status**: Needs Improvement

### Performance and Availability

#### C10: Resource Cleanup
- **Countermeasure**: Ensure proper cleanup of timers and resources
- **Implementation**:
  - Implement ngOnDestroy in all pipes with timers
  - Clear timeouts properly
  - Limit timer creation
  - Test memory leaks
- **Addresses**: DOS2
- **Status**: Implemented

#### C11: Rate Limiting for Change Detection
- **Countermeasure**: Optimize pipe performance and change detection
- **Implementation**:
  - Use pure pipes where possible
  - Cache computed values
  - Throttle updates in TimeAgoPipe
  - Document performance best practices
- **Addresses**: DOS4
- **Status**: Partially Implemented

#### C12: Input Bounds Checking
- **Countermeasure**: Validate date ranges and prevent extreme values
- **Implementation**:
  - Check for unreasonable dates
  - Validate calculation results
  - Handle overflow/underflow
  - Timeout protection for long operations
- **Addresses**: DOS3
- **Status**: Needs Improvement

### Development Security

#### C13: Secure Development Practices
- **Countermeasure**: Follow secure coding guidelines
- **Implementation**:
  - Code review for all changes
  - Security-focused testing
  - SAST tools in CI/CD
  - Regular security training
- **Addresses**: All EOP threats
- **Status**: Partially Implemented

#### C14: Build Pipeline Security
- **Countermeasure**: Secure CI/CD pipeline
- **Implementation**:
  - Immutable build environments
  - Signed commits required
  - Protected branches
  - Audit logs for all changes
- **Addresses**: T3, R1, R2
- **Status**: Partially Implemented

#### C15: Least Privilege npm Scripts
- **Countermeasure**: Minimize npm script capabilities
- **Implementation**:
  - Review all lifecycle scripts
  - Remove unnecessary scripts
  - Avoid arbitrary code execution
  - Use --ignore-scripts when appropriate
- **Addresses**: EOP4
- **Status**: Implemented

### Monitoring and Incident Response

#### C16: Security Monitoring
- **Countermeasure**: Monitor for security issues and anomalies
- **Implementation**:
  - GitHub security alerts enabled
  - npm audit in CI pipeline
  - Monitor npm download patterns
  - Track reported issues
- **Addresses**: All threats (detection)
- **Status**: Partially Implemented

#### C17: Incident Response Plan
- **Countermeasure**: Documented security incident response
- **Implementation**:
  - Security contact information
  - Vulnerability disclosure policy
  - Patch release process
  - Communication plan for security issues
- **Addresses**: All threats (response)
- **Status**: Needs Documentation

#### C18: Version Pinning and Audit Trail
- **Countermeasure**: Track and audit all version changes
- **Implementation**:
  - Maintain detailed CHANGELOG
  - Semantic versioning compliance
  - Git tags for all releases
  - Release notes with security information
- **Addresses**: R1, R2
- **Status**: Implemented

### Documentation and Education

#### C19: Security Documentation
- **Countermeasure**: Comprehensive security guidance for users
- **Implementation**:
  - Document security considerations
  - Provide safe usage examples
  - Warn about common pitfalls
  - Security best practices guide
- **Addresses**: All threats (prevention through education)
- **Status**: This Document

#### C20: Dependency Update Policy
- **Countermeasure**: Clear policy for dependency management
- **Implementation**:
  - Regular update schedule
  - Security patch SLA
  - Breaking change communication
  - Deprecation notices
- **Addresses**: ID4, EOP3
- **Status**: Needs Documentation

---

## Threat Model Maintenance

**Document Version**: 1.0  
**Last Updated**: 2024  
**Review Cycle**: Quarterly or upon significant changes  
**Owner**: Security Team / Project Maintainers  
**Next Review**: Upon next major release or security incident

### Review Triggers
- New features or significant code changes
- Discovery of new vulnerability in dependencies
- Change in threat landscape
- Security incident or near-miss
- Major version updates of Angular or moment.js

### Approval
This threat model should be reviewed and approved by:
- Project maintainers
- Security team (if applicable)
- Senior developers with security expertise

### Related Documents
- SECURITY.md (if exists) - Vulnerability reporting
- CONTRIBUTING.md - Development guidelines
- CHANGELOG.md - Version history
- README.md - Usage documentation
