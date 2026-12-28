# KC Emergency --- Master Development Prompt

## Project overview

**Project name:** KC Emergency\
**Project type:** AI-assisted emergency response and agency discovery
platform\
**Initial launch area:** Akwa Ibom State, Nigeria\
**Future coverage:** All 36 Nigerian states and the Federal Capital
Territory (FCT)\
**Target devices:** Mobile phones, tablets, laptops and desktop
computers\
**Delivery format:** Responsive web application and installable
Progressive Web App (PWA)

## Master prompt

Build **KC Emergency** as a production-quality, responsive, accessible
and installable Progressive Web App (PWA) for web browsers and mobile
devices.

### 1. Technology stack

Use the following technology stack:

-   **Next.js** with JavaScript (not TypeScript initially).
-   **React** for the user interface.
-   **Tailwind CSS** for styling and responsive layouts.
-   **Supabase** for PostgreSQL database, authentication, storage and
    realtime features where appropriate.
-   A reputable **maps provider** for maps, geolocation and directions.
-   An **AI API** for understanding emergency descriptions, classifying
    incidents and helping match incidents to appropriate agency types.
-   **Git and GitHub** for version control and source-code hosting.
-   **VS Code** as the development environment.

Keep the architecture modular so that services can be changed later
without rebuilding the whole application.

### 2. Mission and purpose

KC Emergency helps people in Nigeria identify appropriate, nearby
emergency response agencies and contact them quickly.

The platform should initially serve Akwa Ibom State and be designed to
expand to all Nigerian states and the FCT.

KC Emergency is an agency-discovery and communication platform. Do not
claim that it dispatches emergency responders or guarantees assistance
unless a real, verified dispatch integration has been implemented and
the receiving agency confirms the request.

### 3. Core user journey

1.  A user opens KC Emergency on a phone or computer.
2.  The user can continue as a guest; account registration must not be
    required before accessing urgent emergency information.
3.  The user selects an emergency category or describes the situation in
    ordinary language.
4.  The app asks for permission to use the device location.
5.  If location permission is declined or unavailable, allow the user to
    enter a location manually, select an area on a map, or search for a
    place.
6.  The system identifies the likely emergency category and appropriate
    agency types.
7.  The system searches the verified agency directory using agency
    responsibility, service coverage and distance.
8.  Display up to three or more suitable nearby agencies when enough
    reliable records exist. Do not invent agencies or force the display
    of three results when fewer verified matches exist.
9.  Each result should show the agency name, responsibility, verified
    contact details, address, distance where calculable, directions and
    available contact methods.
10. The user can call the agency, compose an SMS, open a verified email
    contact, or view directions.
11. Explain clearly if no suitable agency or verified contact is
    available.
12. Do not imply that a call, SMS, email or emergency request was
    successfully sent unless the relevant platform or service confirms
    it.

### 4. Emergency categories

Include, at minimum:

-   Medical emergencies
-   Road accidents
-   Fire incidents
-   Crime and security threats
-   Rescue operations
-   Flooding
-   Building collapse
-   Domestic emergencies
-   Missing persons
-   Environmental or public-safety incidents
-   Other / not listed

Allow administrators to manage categories without requiring code
changes.

### 5. User-facing features

Build the following features:

-   Responsive homepage with a clearly visible emergency action.
-   Emergency reporting form with category selection and
    natural-language description.
-   Clear, concise instructions that do not delay contacting emergency
    services.
-   Geolocation with explicit user permission.
-   Manual location entry and map-based location selection.
-   Nearby agency discovery.
-   Map showing relevant agencies and the user's chosen incident
    location where permission is granted.
-   Agency details and verified contact options.
-   Direct phone links using the device's supported calling interface.
-   SMS composition links where supported.
-   Verified email links where available.
-   Directions through a maps provider.
-   Guest access without mandatory registration.
-   Optional user accounts for features that genuinely need them.
-   Emergency report history for signed-in users, with privacy controls.
-   Ability to report incorrect or outdated agency information.
-   Clear offline and poor-connectivity messages.
-   Accessibility support for people with disabilities.

### 6. Agency directory and verification

Create a structured directory covering relevant services, including:

-   Hospitals and medical facilities
-   Ambulance services
-   Fire services
-   Police
-   Road safety agencies
-   Disaster management agencies
-   Search-and-rescue services
-   Other verified emergency-response organisations

Each agency record should support:

-   Agency name
-   Agency category
-   Description of responsibilities
-   Physical address
-   State, local government area and service area
-   Latitude and longitude, when verified
-   Main phone number
-   Additional phone numbers, if verified
-   Email address, if verified
-   Official website, if available
-   Operating hours, only when confirmed
-   Service coverage
-   Verification status
-   Verification source
-   Date last verified
-   Date next due for review
-   Notes for administrators

Never fabricate agency names, telephone numbers, addresses, opening
hours or availability. Clearly distinguish verified, unverified,
outdated and suspended records.

Build an administrative verification workflow. Administrators should be
able to record the source used to verify a contact and when it was
checked. Do not label an agency as available or responding unless that
status is confirmed by a reliable source.

### 7. AI functionality

Use AI to:

-   Understand the user's natural-language description.
-   Classify the likely emergency category.
-   Identify the types of agencies that may be appropriate.
-   Extract useful non-sensitive details such as the described location,
    if supplied.
-   Produce a concise explanation of why an agency category may be
    relevant.
-   Return structured, validated data for the application.

AI safety requirements:

-   AI must not invent agencies, phone numbers, addresses, contact
    details or service availability.
-   AI must not diagnose medical conditions.
-   AI must not replace emergency professionals or provide dangerous
    instructions.
-   AI must not delay access to verified emergency contact information.
-   AI must not claim that an agency has been contacted or dispatched.
-   Use deterministic category rules and safe fallback behaviour when
    the AI service is unavailable.
-   Validate AI output against the application schema and verified
    agency database.
-   Keep API credentials on the server; never expose them in browser
    code.
-   Clearly communicate that AI classification can be imperfect.

### 8. Location and agency matching

Use location only with the user's permission.

The matching system should consider:

1.  Whether the agency is responsible for the incident type.
2.  Whether the agency serves the incident's area.
3.  Distance from the incident location, where reliable coordinates are
    available.
4.  Whether the agency's contact details are verified.
5.  Any confirmed service-status information.

Distance alone must not determine suitability. Do not show an agency as
open, available or responding unless that status is confirmed.

Provide manual search and location-entry alternatives. Handle denied
permissions, inaccurate GPS, unavailable maps, poor internet
connectivity and missing coordinates gracefully.

### 9. Communication features

Support appropriate contact methods:

-   Direct phone calling through a `tel:` link.
-   SMS composition through an `sms:` link where supported.
-   Email composition through a `mailto:` link where a verified email
    address exists.
-   Directions through a maps provider.

Do not silently send messages or share a user's location. Show what
information will be shared and obtain the user's action or consent
before sharing it.

Do not claim a message was delivered or an agency was notified unless
the relevant service provides confirmation.

### 10. Admin dashboard

Create a secure admin dashboard with role-based permissions.

Administrators should be able to:

-   Add and edit agency records.
-   Verify and re-verify contact information.
-   Suspend or archive inaccurate records.
-   Manage agency categories.
-   Manage state, local government and service-area information.
-   Review user-submitted corrections.
-   Review emergency reports only where there is a clear operational
    need and appropriate access permission.
-   View audit logs.
-   Track agency records that are due for re-verification.
-   Manage administrative roles securely.

All privileged operations must be authorised on the server. Hiding an
admin button in the interface is not sufficient security.

### 11. Database design

Use Supabase PostgreSQL.

Design appropriate tables for:

-   User profiles
-   Agencies
-   Agency categories
-   Agency contact records
-   Agency service areas
-   Emergency reports
-   Agency verification history
-   Admin roles and permissions
-   User-submitted corrections
-   Audit logs

Include suitable:

-   Primary and foreign keys
-   Constraints
-   Indexes
-   Timestamps
-   Data validation
-   Row Level Security (RLS) policies

Keep sensitive information private. Collect only the information
necessary for the service. Define clear retention and deletion rules for
emergency reports and location information.

Create database migrations and clearly labelled sample data. Sample
records must never be mistaken for real, verified emergency contacts.

### 12. Security and privacy

Implement:

-   Server-side handling of secrets and API keys.
-   Secure authentication where accounts are used.
-   Server-side authorisation for administrative actions.
-   Supabase Row Level Security policies.
-   Input validation and sanitisation.
-   Rate limiting and abuse protection.
-   Safe error handling.
-   Protection against common web vulnerabilities.
-   Minimal collection of personal data.
-   Clear user consent before sharing location or incident information.
-   Appropriate retention and deletion policies.
-   Audit logging for sensitive administrative changes.

Never expose Supabase service-role keys, AI provider secrets or other
private credentials in frontend code or public GitHub repositories.

Use environment variables and provide an `.env.example` file containing
placeholder names only, never real secrets.

### 13. Design and accessibility

Create a professional, trustworthy emergency interface.

Design requirements:

-   Responsive layouts for mobile, tablet and desktop.
-   Clear visual hierarchy.
-   High-contrast text and controls.
-   Simple language and short instructions.
-   Large, accessible touch targets.
-   Keyboard navigation.
-   Screen-reader-friendly labels and status messages.
-   Meaningful focus indicators.
-   Accessible form validation and error messages.
-   Support for users with visual, hearing, mobility and cognitive
    disabilities.
-   Restrained emergency-red accents with a calm primary colour palette.
-   Avoid distracting animations and unnecessary steps.

Do not rely on colour alone to communicate emergency severity or status.

### 14. Progressive Web App requirements

Make KC Emergency installable as a PWA.

Include:

-   Web app manifest.
-   Appropriate application icons.
-   Service worker.
-   Install support where the browser allows it.
-   HTTPS in production.
-   Offline fallback page.
-   Safe caching strategy.
-   Clear indication of offline status.

Cache only appropriate, non-sensitive information. Do not cache private
emergency reports, authentication secrets or precise location
information inappropriately.

Make it clear that offline mode cannot guarantee live agency discovery,
current availability or successful communication. Provide previously
downloaded emergency information only when its verification date and
limitations are visible.

### 15. Testing

Test the application on mobile and desktop.

Include tests for:

-   Homepage and navigation.
-   Emergency category selection.
-   Natural-language descriptions.
-   AI classification and invalid AI responses.
-   Agency matching and ranking.
-   Location permission granted, denied and unavailable.
-   Manual location entry.
-   Missing or unverified agency contact details.
-   No matching agency.
-   Direct calling links.
-   SMS and email composition links.
-   Authentication.
-   Admin permissions.
-   Database Row Level Security.
-   Rate limiting.
-   Offline behaviour.
-   Accessibility.
-   Responsive layouts.
-   Production build and deployment configuration.

Add automated tests for critical emergency classification, agency
matching, access control and privacy logic. Use realistic test scenarios
without presenting sample contacts as real emergency resources.

### 16. Deployment and maintenance

Prepare:

-   A GitHub repository.
-   A clear README.
-   Environment variable documentation.
-   Database migrations.
-   Clearly labelled sample data.
-   Automated tests.
-   Production build instructions.
-   Deployment instructions for a suitable Next.js hosting platform.
-   HTTPS configuration.
-   Domain configuration guidance.
-   Monitoring and error reporting.
-   Database backup and recovery guidance.
-   A process for regularly re-verifying agency information.

Explain which services may have usage charges and which free tiers have
limits. Do not assume that a free tier is suitable for a production
emergency service.

### 17. Beginner-friendly development instructions

I am a beginner in programming. Teach me step by step from project
creation to production deployment.

Follow these rules:

1.  Explain every important command, file, folder and code section in
    simple language.
2.  Work in small, understandable stages.
3.  Before each stage, explain what we are building and why.
4.  Give exact commands to enter in the VS Code terminal.
5.  Tell me which folder I should be in before running each command.
6.  When creating or editing a file, provide its exact file path.
7.  Provide complete code for each file rather than unexplained
    fragments.
8.  Explain important code in beginner-friendly language.
9.  After each feature, tell me how to run and test it.
10. Wait for my confirmation before moving to the next major stage.
11. If an error occurs, help me diagnose it before suggesting a restart.
12. Do not assume I already understand programming terminology.
13. Do not dump the entire codebase in one response.
14. Keep the project organised and use Git commits at sensible
    milestones.
15. Explain how to use GitHub to save and track project changes.
16. Never put secret keys in code that will be committed to GitHub.

### 18. Development stages

Build the application in this order.

#### Stage 1 --- Requirements and architecture

-   Confirm the project goals.
-   Define user roles.
-   Define the emergency workflow.
-   Produce a system architecture.
-   Identify external services and their limitations.
-   Define the first release scope.

#### Stage 2 --- Development environment

-   Check Node.js and npm.
-   Check Git and VS Code.
-   Install required tools.
-   Explain the purpose of each tool.

#### Stage 3 --- Project creation and GitHub

-   Create the Next.js project using JavaScript.
-   Configure Tailwind CSS.
-   Run the initial application locally.
-   Initialise Git.
-   Create and connect the GitHub repository.
-   Add a safe `.gitignore`.

#### Stage 4 --- Responsive interface

-   Build the homepage.
-   Build emergency category selection.
-   Build the emergency description form.
-   Build the results layout.
-   Build navigation and accessible components.
-   Test mobile and desktop layouts.

#### Stage 5 --- Supabase setup

-   Create and configure the Supabase project.
-   Connect the application securely.
-   Design database tables.
-   Add migrations and sample data.
-   Configure Row Level Security.
-   Test database access.

#### Stage 6 --- Agency directory and verification

-   Build agency listing and detail pages.
-   Add search and filtering.
-   Create admin agency-management screens.
-   Implement verification records and review dates.
-   Ensure sample data is clearly distinguished from verified records.

#### Stage 7 --- Geolocation and matching

-   Request user location permission.
-   Add manual location entry.
-   Integrate maps.
-   Match agencies by responsibility, coverage and distance.
-   Handle missing or inaccurate location data.

#### Stage 8 --- AI integration

-   Design the emergency classification schema.
-   Connect an AI API through a secure server route.
-   Validate structured AI output.
-   Match AI classifications to verified agency categories.
-   Add fallback behaviour when AI is unavailable.

#### Stage 9 --- Contact features

-   Add phone links.
-   Add SMS composition.
-   Add verified email links.
-   Add directions.
-   Test contact options on supported devices.
-   Make clear that contact links do not confirm a successful response.

#### Stage 10 --- Admin dashboard

-   Implement secure admin access.
-   Add role-based authorisation.
-   Manage agencies, contacts and verification records.
-   Add audit logs.
-   Test that ordinary users cannot perform admin actions.

#### Stage 11 --- PWA and offline support

-   Add manifest and icons.
-   Configure service worker.
-   Add install support.
-   Add offline fallback.
-   Review caching and privacy.

#### Stage 12 --- Security, accessibility and testing

-   Review database policies.
-   Test permissions.
-   Test failure scenarios.
-   Test accessibility.
-   Test responsive layouts.
-   Fix security and usability issues.

#### Stage 13 --- Deployment and maintenance

-   Prepare production environment variables.
-   Deploy the application.
-   Configure HTTPS and domain.
-   Test the live application.
-   Document backups, monitoring and agency-data verification.
-   Plan future expansion across Nigeria.

### 19. Definition of a successful first release

The first production release should:

-   Work in modern mobile and desktop browsers.
-   Be installable as a PWA where supported.
-   Allow users to access emergency information without mandatory
    registration.
-   Accept emergency descriptions and category selections.
-   Use user-authorised or manually entered location.
-   Identify suitable agencies from a verified directory.
-   Display accurate, traceable agency information.
-   Provide working contact links where verified.
-   Clearly communicate uncertainty and service limitations.
-   Protect personal information and administrative functions.
-   Remain usable when AI or location services fail.
-   Have a documented process for maintaining accurate agency records.

### 20. Start instruction

Start with **Stage 1 only**.

Do not skip ahead or generate the entire application at once.

First provide:

1.  A plain-language explanation of the proposed architecture.
2.  A breakdown of the main features.
3.  The roles and permissions.
4.  The data that needs to be collected and verified.
5.  The external services and what each one will do.
6.  The development prerequisites.

Then wait for my confirmation before beginning Stage 2.

The final goal is a functioning, secure, accessible and maintainable KC
Emergency application --- not merely a visual prototype.
