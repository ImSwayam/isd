# EventHub - Inter-College Events Platform

A comprehensive full-stack web application for discovering and organizing college events across cities, built with Next.js 16, React 19, TypeScript, Tailwind CSS, and Firebase.

## Features

### For Attendees (Students)
- **Event Discovery**: Browse and filter events by date, price, tags, college, and city
- **Personalized Feed**: "For You" section with recommended events based on interests
- **Event Details**: Complete event information with ratings, reviews, and specifics
- **Ticket Management**: Purchase tickets, view QR codes, and transfer to friends
- **Digital Wallet**: Virtual balance for easy event booking
- **Follow Clubs**: Get updates from favorite organisers and clubs
- **Saved Events**: Save events for later viewing
- **Notifications**: Real-time event reminders and announcements

### For Organisers
- **Event Management**: Create, edit, and manage events with full details
- **Event Specifics**: Add food options, seating arrangements, guest interactions, and criteria
- **Pricing & Capacity**: Set ticket prices and event capacity
- **Special Campaigns**: Mark events as part of "New Event Friday" or other themed days
- **Analytics Dashboard**: Track bookings, retention rates, geographical reach
- **Promotional Content**: Create and schedule promotional posts for social media
- **Support Chat**: Manage customer support tickets organized by category
- **Schedule Management**: Calendar view and announcement system
- **Badges & Incentives**: Earn "Top Organiser" and "Rising Organiser" badges

### Platform Features
- **Dual Authentication**: Email/password and Google Sign-In
- **Role-Based Access**: Separate dashboards and features for attendees and organisers
- **Responsive Design**: Mobile-first design with full desktop support
- **Dark Theme**: Modern dark interface with vibrant purple and orange accents
- **Real-Time Notifications**: Chat system and event updates
- **Firebase Backend**: Firestore for data, Auth for authentication, Storage for assets

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **UI Components**: shadcn/ui, Recharts for analytics
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Development**: ESLint, TypeScript strict mode

## Project Structure

\`\`\`
eventhub/
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Landing page
│   ├── globals.css                # Global styles with theme
│   ├── auth/
│   │   ├── signup/page.tsx
│   │   └── login/page.tsx
│   └── dashboard/
│       ├── layout.tsx             # Dashboard layout
│       ├── page.tsx               # Dashboard overview
│       ├── discover/page.tsx      # Event discovery
│       ├── bookings/page.tsx
│       ├── saved/page.tsx
│       ├── clubs/page.tsx
│       ├── wallet/page.tsx
│       ├── events/
│       │   ├── page.tsx           # Events management
│       │   ├── new/page.tsx       # Create event
│       │   └── [eventId]/page.tsx # Edit event
│       ├── analytics/page.tsx
│       ├── social/page.tsx
│       ├── schedule/page.tsx
│       ├── chat/page.tsx
│       ├── booking/
│       │   └── [eventId]/page.tsx
│       └── settings/page.tsx
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── auth-context.tsx           # Auth context provider
│   ├── dashboard-layout.tsx       # Dashboard layout component
│   ├── event-card.tsx
│   ├── event-detail-modal.tsx
│   ├── landing-page.tsx
│   ├── loading-skeleton.tsx
│   ├── notification-center.tsx
│   └── ...
├── lib/
│   ├── firebase.ts                # Firebase config & init
│   ├── auth.ts                    # Auth functions
│   ├── types.ts                   # TypeScript types
│   ├── users.ts                   # User data access
│   ├── events.ts                  # Events data access
│   ├── chat.ts                    # Chat data access
│   ├── notifications.ts           # Notifications data access
│   └── utils.ts
├── middleware.ts
├── .env.local.example
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
\`\`\`

## Firebase Collections

### Users
- User profiles with role, college, interests, and wallet

### Clubs
- Organiser club information with followers and categories

### Events
- Complete event details with tickets, ratings, and specifics

### Tickets
- User ticket purchases with QR codes and transfer history

### Chats
- Support chat rooms with message subcollections

### Notifications
- User notifications with types and read status

### EventRatings
- User reviews and ratings for events

### Sponsors
- Event sponsors with branding information

### Announcements
- Scheduled announcements from organisers

### AnalyticsSnapshots
- Organiser analytics and performance metrics

## Getting Started

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd eventhub
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up Firebase**
   - Create a Firebase project
   - Copy your config values to `.env.local`
   - Reference `.env.local.example` for required variables

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open in browser**
   - Visit `http://localhost:3000`

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

\`\`\`bash
npm run build
npm run start
\`\`\`

## Future Enhancements

- Real payment gateway integration (Stripe/Razorpay)
- Email notifications and reminders
- Advanced search with Algolia
- Live event streaming
- Sponsor management dashboard
- Advanced analytics and insights
- Mobile app with React Native
- Event recommendation ML model
- Video integration for event previews

## Contributing

See CONTRIBUTING.md for guidelines

## License

MIT License - see LICENSE file for details

## Support

For support, email support@eventhub.com or open an issue on GitHub.
