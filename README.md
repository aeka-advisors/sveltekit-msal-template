# MSAL Authentication Demo

A simple SvelteKit application demonstrating Microsoft Authentication Library (MSAL) integration for Azure Active Directory authentication.

## Features

- 🔐 Microsoft/Azure AD authentication using MSAL
- 👤 User profile display with Microsoft Graph integration
- 🛡️ Protected routes that require authentication
- 📱 Responsive design with Tailwind CSS
- ⚡ Built with SvelteKit and TypeScript

## Prerequisites

Before running this application, you need:

1. **Azure AD App Registration**: Register an application in Azure Active Directory
2. **Node.js**: Version 18 or higher
3. **npm or yarn**: For package management

## Azure AD Setup

### 1. Create App Registration

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** → **App registrations**
3. Click **New registration**
4. Fill in the details:
   - **Name**: Your app name (e.g., "MSAL SvelteKit Demo")
   - **Supported account types**: Choose based on your needs
   - **Redirect URI**: Select "Single-page application (SPA)" and enter `http://localhost:3000`

### 2. Configure App Registration

1. After creation, note down the **Application (client) ID**
2. Note down the **Directory (tenant) ID** from the Overview page
3. Under **Authentication**:
   - Ensure `http://localhost:3000` is listed as a redirect URI
   - Under "Implicit grant and hybrid flows", you can leave both unchecked (MSAL uses PKCE)

### 3. API Permissions (Optional)

If you want to access additional Microsoft Graph APIs:
1. Go to **API permissions**
2. Click **Add a permission**
3. Select **Microsoft Graph** → **Delegated permissions**
4. Add permissions like `User.Read`, `User.ReadBasic.All`, etc.

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and update with your Azure AD app registration details:

```bash
# MSAL Authentication Configuration
PUBLIC_MSAL_CLIENT_ID=your-application-client-id
PUBLIC_MSAL_AUTHORITY=https://login.microsoftonline.com/your-tenant-domain.com
PUBLIC_MSAL_REDIRECT_URI=http://localhost:3000
PUBLIC_MSAL_POST_LOGOUT_REDIRECT_URI=http://localhost:3000

# Microsoft Graph Configuration
PUBLIC_GRAPH_ME_ENDPOINT=https://graph.microsoft.com/v1.0/me
```

**Authority URL Options:**

- **For personal Microsoft accounts**: `https://login.microsoftonline.com/consumers`
- **For work/school accounts only**: `https://login.microsoftonline.com/organizations`
- **For both personal and work/school accounts**: `https://login.microsoftonline.com/common`
- **For specific tenant**: `https://login.microsoftonline.com/your-tenant-domain.com`

### 3. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

```
src/
├── lib/
│   ├── auth/
│   │   ├── msal-config.ts      # MSAL configuration
│   │   ├── auth-service.ts     # Authentication service
│   │   ├── auth-store.ts       # Svelte stores for auth state
│   │   └── api-client.ts       # API client with token handling
│   ├── server/
│   │   ├── token-validation.ts # Server-side token validation utilities
│   │   └── auth-middleware.ts  # API route protection middleware
│   └── components/
│       ├── auth/
│       │   ├── LoginButton.svelte    # Login/logout component
│       │   └── UserInfo.svelte       # User information display
│       └── ApiTestDashboard.svelte   # API testing interface
├── routes/
│   ├── +layout.svelte          # Main layout with auth integration
│   ├── +page.svelte           # Home page
│   ├── profile/
│   │   └── +page.svelte       # Protected profile page
│   ├── api-test/
│   │   └── +page.svelte       # API testing page
│   └── api/
│       ├── auth/
│       │   └── validate/
│       │       └── +server.ts  # Token validation endpoint
│       └── protected/
│           ├── data/
│           │   └── +server.ts  # Protected data endpoint
│           └── user/
│               └── +server.ts  # Protected user endpoint
```

## API Endpoints

### Authentication API

#### `POST /api/auth/validate`
Validates MSAL access tokens using Microsoft Graph API validation.

**Headers:**
```
Authorization: Bearer <your-msal-access-token>
Content-Type: application/json
```

**Response (Success):**
```json
{
  "valid": true,
  "message": "Token is valid",
  "userInfo": {
    "id": "user-id",
    "displayName": "User Name",
    "mail": "user@example.com"
  },
  "validatedBy": "microsoft-graph"
}
```

**Response (Error):**
```json
{
  "valid": false,
  "error": "Token validation failed",
  "details": {
    "graphError": "Error message"
  }
}
```

#### `GET /api/auth/validate`
Quick authentication check.

**Headers:**
```
Authorization: Bearer <your-msal-access-token>
```

**Response:**
```json
{
  "authenticated": true,
  "user": {
    "id": "user-id",
    "displayName": "User Name"
  }
}
```

### Protected API Endpoints

All protected endpoints require a valid MSAL token in the Authorization header.

#### `GET /api/protected/data`
Returns confidential data for authenticated users.

#### `POST /api/protected/data`
Processes data submission from authenticated users.

#### `GET /api/protected/user`
Returns detailed user profile information.

#### `PUT /api/protected/user`
Updates user profile information.

## Token Validation Process

The application implements a dual validation approach:

1. **Primary Validation**: Uses Microsoft Graph API (`/v1.0/me`) to validate tokens
   - Most reliable method
   - Validates token authenticity with Microsoft
   - Returns current user information

2. **Fallback Validation**: JWT signature verification
   - Uses Microsoft's public keys (JWKS)
   - Validates token structure and signature
   - Checks expiration and issuer

### Frontend Token Handling

The `ApiClient` class automatically:
- Retrieves tokens from MSAL cache
- Includes tokens in API request headers
- Handles token refresh when needed
- Provides error handling for authentication failures

**Example Usage:**
```typescript
import { apiClient } from '$lib/auth/api-client';

// Validate current token
const result = await apiClient.validateToken();

// Fetch protected data
const data = await apiClient.getProtectedData();

// Get user profile
const profile = await apiClient.getUserProfile();
```

## How It Works

### Authentication Flow

1. **Initialization**: When the app loads, MSAL initializes and checks for existing authentication
2. **Login**: Users click "Sign In with Microsoft" to trigger the authentication popup
3. **Token Management**: MSAL handles token acquisition and renewal automatically
4. **State Management**: Svelte stores manage authentication state across the application
5. **Protected Routes**: The profile page redirects unauthenticated users to the home page

### Key Components

- **AuthService**: Wraps MSAL PublicClientApplication with convenient methods
- **Auth Store**: Reactive Svelte stores for authentication state
- **LoginButton**: Handles login/logout UI and actions
- **UserInfo**: Displays user profile information from Microsoft Graph

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run check`: Run type checking
- `npm run lint`: Lint code
- `npm run format`: Format code

## Troubleshooting

### Common Issues

1. **"AADB2C90006" Error**: Check that your redirect URI is correctly configured in Azure AD
2. **CORS Errors**: Ensure you're running on the correct port (3000) and that it matches your Azure AD configuration
3. **"Application is not assigned" Error**: Make sure the app registration allows the account type you're trying to use

### Authentication Not Working?

1. Check browser console for errors
2. Verify your `clientId` and `authority` in `msal-config.ts`
3. Ensure redirect URI in Azure AD matches exactly (including port)
4. Check that popup blockers aren't preventing the authentication popup

## Learn More

- [MSAL.js Documentation](https://docs.microsoft.com/en-us/azure/active-directory/develop/msal-js-initializing-client-applications)
- [SvelteKit Documentation](https://kit.svelte.dev/docs)
- [Microsoft Graph API](https://docs.microsoft.com/en-us/graph/)
- [Azure AD App Registration](https://docs.microsoft.com/en-us/azure/active-directory/develop/quickstart-register-app)

## License

MIT
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
