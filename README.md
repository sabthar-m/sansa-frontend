# Sansa Ticket Management System - Frontend

A modern, production-ready React application for managing support tickets with full CRUD operations, file attachments, and real-time status updates.

## Features

- **Ticket Management**: Create, read, update, and delete support tickets
- **Status Transitions**: Open, In Progress, Resolved, Closed, and Reopen tickets
- **Priority Levels**: LOW, MEDIUM, HIGH, and CRITICAL priority classifications
- **File Attachments**: Upload, download, and delete file attachments on tickets
- **Ticket Assignment**: Assign and unassign tickets to users
- **Pagination & Sorting**: Efficient data browsing with customizable sorting
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Type Safety**: Full TypeScript implementation
- **Performance Optimized**: Code splitting, memoization, and React Query caching

## Tech Stack

- **React 19** - UI Library
- **TypeScript** - Type safety
- **React Router v7** - Client-side routing
- **TanStack Query (React Query)** - Data fetching and caching
- **Axios** - HTTP client
- **shadcn/ui** - Component library
- **Tailwind CSS** - Styling
- **Sonner** - Toast notifications
- **Lucide React** - Icon library
- **date-fns** - Date formatting

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui base components
│   ├── StatusBadge.tsx # Status indicator component
│   ├── PriorityBadge.tsx # Priority indicator component
│   ├── TicketCard.tsx  # Ticket list item component
│   ├── LoadingSpinner.tsx # Loading state component
│   └── ErrorMessage.tsx # Error display component
├── pages/              # Page components
│   ├── TicketsList.tsx # Main tickets list page
│   ├── TicketDetails.tsx # Ticket detail view
│   └── TicketForm.tsx  # Create/Edit ticket form
├── services/           # API services
│   ├── api.ts          # Axios configuration
│   └── ticketService.ts # Ticket API methods
├── types/              # TypeScript type definitions
│   └── ticket.ts       # Ticket-related types
└── lib/                # Utility functions
    └── utils.ts        # Helper utilities
```

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn
- Backend API running on `http://localhost:9090` (or configure in `.env`)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sansa-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional - defaults to localhost:9090):
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`.

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:9090
```

## API Integration

The application integrates with the Sansa Backend API. All API calls are configured in `src/services/ticketService.ts` with the following endpoints:

- `GET /api/tickets` - Get all tickets (paginated)
- `GET /api/tickets/{id}` - Get single ticket
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/{id}` - Update ticket
- `DELETE /api/tickets/{id}` - Delete ticket
- `POST /api/tickets/{id}/assign` - Assign ticket
- `POST /api/tickets/{id}/unassign` - Unassign ticket
- `POST /api/tickets/{id}/resolve` - Mark as resolved
- `POST /api/tickets/{id}/reopen` - Reopen ticket
- `POST /api/tickets/{id}/close` - Close ticket
- `GET /api/tickets/{ticketId}/attachments` - Get attachments
- `POST /api/tickets/{ticketId}/attachments` - Upload attachment
- `GET /api/tickets/attachments/{id}/download` - Download attachment
- `DELETE /api/tickets/attachments/{id}` - Delete attachment

## Performance Optimizations

### Critical Path Optimizations

1. **Code Splitting**: Pages are lazy-loaded to reduce initial bundle size
   ```typescript
   const TicketsList = lazy(() => import("./pages/TicketsList"));
   ```

2. **Component Memoization**: Frequently rendered components use React.memo
   ```typescript
   const TicketCard = memo(({ ticket, onClick }) => { ... });
   ```

3. **React Query Caching**: API responses are cached for 5 minutes
   ```typescript
   staleTime: 5 * 60 * 1000 // 5 minutes
   ```

4. **Request Timeout**: Prevents hanging requests (30s timeout)
   ```typescript
   timeout: 30000 // 30 seconds
   ```

5. **Optimistic Updates**: React Query mutations invalidate cache for instant UI updates

## Code Quality

- **Clean Code**: Consistent naming conventions and code organization
- **Type Safety**: Full TypeScript coverage with strict mode
- **Reusability**: DRY principles with reusable components and hooks
- **Comments**: Critical paths and performance optimizations are documented
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Loading indicators for all async operations

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Production Build

To create a production build:

```bash
npm run build
```

The optimized build will be created in the `build/` folder. You can serve it with:

```bash
npx serve -s build
```

## Deployment

The application can be deployed to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: Connect your repository or drag & drop the `build` folder
- **AWS S3**: Upload the `build` folder contents
- **GitHub Pages**: Use `gh-pages` package

## Contributing

1. Follow the existing code style
2. Add comments for complex logic and performance optimizations
3. Keep components small and focused
4. Use TypeScript types for all props and state
5. Test thoroughly before submitting

## License

Apache 2.0

## Support

For issues and questions, please open an issue on GitHub or contact support@sansa.com.
# sansa-frontend
