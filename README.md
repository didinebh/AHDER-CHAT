# AHDER - Real-Time Chat Application

A full-stack real-time chat web application with a Razer-inspired dark theme and neon green accents.

![AHDER](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=39FF14)
![TypeScript](https://img.shields.io/badge/TypeScript-5-black?logo=typescript&logoColor=39FF14)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-black?logo=supabase&logoColor=39FF14)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-black?logo=tailwindcss&logoColor=39FF14)

## Features

- **Authentication**: Secure login/signup with Supabase Auth
- **Real-time Messaging**: Instant 1-on-1 chat with Supabase Realtime
- **Media Support**: Send photos and GIFs (Giphy integration)
- **User Search**: Find and add friends by username
- **Razer Theme**: Dark mode with neon green accents and glow effects
- **Glassmorphism UI**: Modern transparent backgrounds with blur effects
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Backend**: Supabase (PostgreSQL, Auth, Realtime, Storage)
- **State Management**: Zustand
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ (install from https://nodejs.org/)
- Supabase account (https://supabase.com)
- Giphy API key (optional, for GIF picker)

### Installation

1. **Clone and install dependencies**
   ```bash
   cd ahder
   npm install
   ```

2. **Set up Supabase**
   - Create a new project at https://supabase.com
   - Go to SQL Editor and run the schema from `supabase/schema.sql`
   - Enable Realtime for the tables (Database > Replication)
   - Create a storage bucket named `ahder-uploads` (Storage > New bucket)

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_GIPHY_API_KEY=your-giphy-key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
ahder/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── dashboard/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Logo.tsx
│   │   │   ├── Button.tsx
│   │   │   └── Input.tsx
│   │   └── chat/
│   │       ├── Sidebar.tsx
│   │       ├── FriendsList.tsx
│   │       ├── UserSearch.tsx
│   │       ├── ConversationItem.tsx
│   │       ├── ChatHeader.tsx
│   │       ├── MessageList.tsx
│   │       ├── MessageBubble.tsx
│   │       ├── MessageInput.tsx
│   │       └── GifPicker.tsx
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── store.ts
│   └── types/
├── supabase/
│   └── schema.sql
├── tailwind.config.ts
└── package.json
```

## Supabase Schema

The database schema includes:

- **profiles**: User profiles (extends auth.users)
- **friendships**: Friend connections between users
- **messages**: Chat messages with media support

Run the SQL from `supabase/schema.sql` in your Supabase SQL Editor.

## Deployment

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Netlify

1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variables
5. Deploy

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Razer Black | `#000000` | Background |
| Slate Gray | `#121212` | Cards, panels |
| Charcoal | `#1a1a1a` | Elevated surfaces |
| Neon Green | `#39FF14` | Accents, buttons, status |

## License

MIT

---

Built with Next.js and Supabase
