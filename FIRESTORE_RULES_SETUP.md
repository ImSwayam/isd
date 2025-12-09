# Firestore Security Rules Setup

To fix the permissions error, you need to apply the Firestore security rules to your Firebase project.

## Steps:

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **event-management-app-6afe7**
3. In the left sidebar, click on **Firestore Database**
4. Click on the **Rules** tab
5. Copy the contents from `scripts/firestore-rules.txt`
6. Paste them into the rules editor
7. Click **Publish**

## What these rules do:

- **Users**: Users can read all user profiles but only edit their own
- **Events**: All authenticated users can read and create events. Only the organiser or co-organisers can update/delete
- **Registrations**: All authenticated users can read and create registrations. Only the user who created a registration can update/delete it
- **Announcements**: All authenticated users can read and create announcements. Only the organiser who created an announcement can update/delete it
- **Notifications**: Users can only read their own notifications and manage them

## Alternative: Development Mode (NOT RECOMMENDED FOR PRODUCTION)

If you want to test without authentication temporarily, you can use these permissive rules (ONLY for development):

\`\`\`
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
\`\`\`

⚠️ **Warning**: The above rules allow anyone to read and write to your database. Only use this for development and testing!
