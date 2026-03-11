Known firebase commands

npm install -g firebase-tools
npm uninstall -g firebase-tools

firebase login
firebase logout
firebase init

firebase use --add
"You can create multiple project aliases by running
`firebase use --add`,
but for now we'll just set up a default project."

firebase deploy

firebase serve (test running the server)




HOW TO USE FIREBASE TO DEPLOY

0. Build your React project using the command:
    npm run build

1. If you don't have it installed, install firebase with the command:
    npm install -g firebase-tools

2. Run the command:
    firebase login
and login to your GMail account that has access and permissions to the Firebase project.

3. Delete the .firebaserc, firebase.json files, and the .firebase folder from the project (if they exist).
   This deletes the existing firebase configuration.

4. Run the command:
    firebase init
   This walks you through the steps to create a new firebase configuration.

   For each step in this process:
   a. Only select to configure Hosting.
   b. Set 'build' as the public directory (no quotation marks)
   c. Choose 'Yes' for 'Configure as a single page app?'.
   d. Choose 'No' for 'File index.html already exists. Overwrite?'

5. Run the command:
    firebase deploy
   This deploys your built project live. Next time you make a new build, you
   don't have to do step 4 again, unless you want to change the Firebase configuration.
