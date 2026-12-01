# GEM installation guide

This guide is for people who are new to React and have never run a React Native or Expo app before. You do not need to know React to follow the installation steps.

## What you will install

- **Node.js and npm**: run the app's development tools and install its packages. npm is included when you install Node.js.
- **GEM's mobile app**: the React Native app is in the `mobile` folder.
- **Expo Go** (optional): preview the app on a real phone without building an installer.
- **Visual Studio Code** (optional): open and edit the project files.

The GEM mobile app uses Expo SDK 58. Install a current Node.js LTS release from [nodejs.org](https://nodejs.org/). For the simplest first run, you do not need to install React, Android Studio, or Xcode separately.

## 1. Download the project

Choose either option:

### Option A: Download a ZIP (no Git required)

1. Open the [GEM repository on GitHub](https://github.com/Emmanuel-Praise/GEM).
2. Select **Code**, then **Download ZIP**.
3. Find the downloaded ZIP file (usually in **Downloads**) and extract it.
4. Open the extracted `GEM` folder. It should contain a folder named `mobile`.

### Option B: Clone with Git

If Git is installed, open PowerShell or a terminal and run:

```powershell
git clone https://github.com/Emmanuel-Praise/GEM.git
cd GEM
```

## 2. Install Node.js

1. Download the **LTS** version from [nodejs.org](https://nodejs.org/).
2. Run the installer and keep the standard options selected.
3. Close and reopen PowerShell or your terminal after installation.
4. Check that Node.js and npm are available:

```powershell
node --version
npm --version
```

Both commands should print a version number. If either says the command was not found, restart your computer and try again. If it still fails, reinstall Node.js and make sure the installer adds it to `PATH`.

## 3. Install GEM's app packages

Open PowerShell or a terminal **inside the downloaded `GEM` folder**, then move into the mobile app folder:

```powershell
cd mobile
```

If your terminal is somewhere else, first change to the location where you extracted the project. For example:

```powershell
cd C:\Users\YourName\Downloads\GEM\mobile
```

Replace `YourName` with your Windows account name. In File Explorer, you can also open the `mobile` folder, right-click an empty area, and choose **Open in Terminal**.

Install the exact package versions recorded for this project:

```powershell
npm ci
```

This may take a few minutes the first time. Keep the terminal open until it finishes. You only need to run `npm ci` again if you delete the `mobile\node_modules` folder or the project dependencies change.

## 4. Start the app

Make sure your terminal is still in the `mobile` folder. Then choose one of the following.

### Open it in a web browser

```powershell
npm run web
```

Expo starts a local development server and opens the app in your browser. If it does not open automatically, look at the terminal for the local web address.

### Open it on an Android or iPhone

1. Install **Expo Go** from the [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) or [Apple App Store](https://apps.apple.com/app/expo-go/id982107779).
2. Start the development server:

   ```powershell
   npm start
   ```

3. Keep the terminal running. It will show a QR code.
4. Connect your phone and computer to the same Wi-Fi network.
5. On Android, open Expo Go and scan the QR code. On iPhone, use the Camera app to scan it, then open the link in Expo Go.

If the connection does not work on your Wi-Fi, stop the server with **Ctrl+C** and try the tunnel command:

```powershell
npm run tunnel
```

Tunnel connections can load more slowly. On iPhone, Expo may ask you to sign in to the same Expo account on the computer and in Expo Go.

## 5. Make your first change

You can edit the project with a text editor such as [Visual Studio Code](https://code.visualstudio.com/). Open the `mobile` folder in the editor. The app should refresh when you save a change while the development server is running.

Useful starting points:

- `mobile\App.tsx` is the app's main entry point.
- `mobile\src\screen` contains the app screens.
- `mobile\src\components` contains pieces of the screens that can be reused.
- `mobile\src\data\mockPosts.ts` contains sample post data.
- `mobile\assets` contains images and video files used by the app.

You can explore these files without changing anything. When you are ready, try changing a piece of visible text, save the file, and look for the update in the browser or on your phone.

## Do I need to install the backend?

No. You can start and explore the mobile app without installing the backend or setting up a database. The app includes sample/demo posts and falls back to mock content if its API is unavailable.

The separate `backend` folder is for running the server and requires additional setup, including Python and a configured database. You can skip it while learning how to start the mobile app.

## Common problems

### `node` or `npm` is not recognized

Install or reinstall Node.js from [nodejs.org](https://nodejs.org/), then close and reopen the terminal. Check again with `node --version` and `npm --version`.

### `npm ci` says it cannot find `package.json`

The command was run from the wrong folder. Run `cd mobile` from the repository folder, then try `npm ci` again. The `package.json` file is inside `mobile`.

### The phone cannot connect to the development server

- Check that the phone and computer are on the same Wi-Fi.
- Keep the terminal running while you use the app.
- Try `npm run tunnel` if your network blocks the normal connection.
- Update Expo Go from your phone's app store if it reports an SDK or compatibility error.

### The app looks unchanged after editing

Make sure you edited a file inside `mobile`, saved it, and kept the development server running. If needed, stop the server with **Ctrl+C** and start it again with `npm start`.

### How do I stop the app?

Return to the terminal running Expo and press **Ctrl+C**.

## Helpful links

- [GEM source code](https://github.com/Emmanuel-Praise/GEM)
- [Expo: Set up your development environment](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Expo: Start developing](https://docs.expo.dev/get-started/start-developing/)
- [React Native: Learn the basics](https://reactnative.dev/docs/tutorial)
