# RIP Firestore Schema

All tenant data lives under `ripAccounts/{accountId}`.

## Collections

| Path | Description |
|------|-------------|
| `ripUsers/{uid}` | User profile, default account |
| `ripUsers/{uid}/accountMemberships/{accountId}` | Index for user's workspaces |
| `ripAccounts/{accountId}` | Workspace (plan, settings, modes) |
| `ripAccounts/{accountId}/members/{uid}` | Team roles |
| `ripAccounts/{accountId}/contacts/{contactId}` | Contact records |
| `ripAccounts/{accountId}/contacts/{cid}/interactions/{id}` | Calls, meetings, messages |
| `ripAccounts/{accountId}/contacts/{cid}/gifts/{id}` | Gift history |

Types are defined in `src/lib/types/index.ts`.

## Contact fields

- **Personal:** firstName, lastName, nickname, gender, birthday, anniversary, relationshipTypes, tags
- **Location:** city, state, country, lat, lng
- **Work:** company, designation, industry, linkedInUrl
- **Social:** facebook, instagram, x, youtube (user-provided only)
- **Interests:** hobbies, sports, brands, restaurants, books, movies
- **Gifting:** budgetMin, budgetMax, preferences, wishlist
- **NGO:** donorTier, volunteerHours, beneficiaryProgram
- **Business:** pipelineStage, dealValue, lastMeetingAt

## Plans

| Plan | Contact limit |
|------|---------------|
| free | 100 |
| pro | 5,000 |
| business | 5,000+ |
| enterprise | custom |
