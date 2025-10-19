# Video Manager App 📱

<img src="ss1.jpeg" width="200" />
<img src="ss2.jpeg" width="200" />

A modern React Native video management application built with Expo, featuring video recording, editing, and playback capabilities with advanced trimming functionality.

## ✨ Features

### 🎥 Video Management
- **Video Recording**: Record videos directly from the app
- **Video Import**: Import videos from device gallery
- **Video Playback**: Built-in video player with controls
- **Video Editing**: Edit video metadata and trim videos
- **Video Sharing**: Share videos with other apps

### 🎬 Video Trimming
- **Advanced Trimming**: Powered by `expo-trim-video` for precise video cutting
- **Real-time Preview**: See trimming results before saving
- **Duration Control**: Set custom start and end times
- **Quality Preservation**: Maintains original video quality during trimming

### 🖼️ Thumbnail Management
- **Auto Thumbnail Generation**: Automatic thumbnail creation from videos
- **Custom Thumbnails**: Upload custom thumbnail images
- **Fallback Placeholders**: Beautiful placeholders when thumbnails fail to load
- **Error Handling**: Graceful handling of thumbnail loading errors

### 💾 Data Management
- **SQLite Database**: Local data storage with SQLite
- **React Query**: Efficient data fetching and caching
- **CRUD Operations**: Create, read, update, and delete videos
- **Data Persistence**: All data stored locally on device

### 🎨 Modern UI/UX
- **Dark Theme**: Beautiful dark mode interface
- **Smooth Animations**: React Native Reanimated for fluid animations
- **Responsive Design**: Works on all screen sizes
- **NativeWind**: Tailwind CSS for React Native styling
- **TypeScript**: Full type safety throughout the app

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app

## 📱 App Structure

```
app/
├── index.tsx          # Home screen with video list
├── create.tsx         # Video creation screen
├── edit.tsx           # Video editing screen
├── video.tsx          # Video detail/playback screen
└── _layout.tsx        # Root layout with providers

components/
├── home/              # Home screen components
│   ├── VideoCard.tsx
│   ├── VideoListHeader.tsx
│   ├── AddButton.tsx
│   └── EmptyState.tsx
├── create/            # Video creation components
│   ├── ActionButtons.tsx
│   ├── MetadataForm.tsx
│   ├── VideoPreview.tsx
│   └── VideoScrubber.tsx
├── video/             # Video playback components
│   ├── VideoPlayer.tsx
│   ├── VideoActions.tsx
│   ├── VideoDetailHeader.tsx
│   ├── VideoInfoSection.tsx
│   └── VideoMetadata.tsx
└── ui/                # Reusable UI components

database/
├── db.ts              # Database configuration
└── videoOperations.ts # Video CRUD operations

utils/
├── validation.ts      # Form validation utilities
└── videoTrimming.ts   # Video trimming utilities

@types/
└── components.d.ts    # TypeScript type definitions
```

## 🛠️ Technologies Used

### Core Framework
- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe JavaScript

### UI & Styling
- **NativeWind**: Tailwind CSS for React Native
- **React Native Reanimated**: Smooth animations
- **Expo Vector Icons**: Icon library

### Video Processing
- **expo-trim-video**: Advanced video trimming functionality
- **expo-video-thumbnails**: Thumbnail generation
- **expo-av**: Video playback and recording
- **expo-image-picker**: Media selection

### Data Management
- **SQLite**: Local database storage
- **TanStack Query**: Data fetching and caching
- **Yup**: Form validation

### Navigation
- **Expo Router**: File-based routing
- **React Navigation**: Navigation components

## 🎯 Key Features Explained

### Video Trimming with expo-trim-video
The app uses `expo-trim-video` for precise video trimming:

```typescript
import * as VideoTrimmer from 'expo-trim-video';

const trimResult = await VideoTrimmer.trimVideo({
  uri: videoUri,
  start: startTime * 1000, // Convert to milliseconds
  end: endTime * 1000,     // Convert to milliseconds
});
```

### Thumbnail Generation
Automatic thumbnail creation with fallback handling:

```typescript
import * as VideoThumbnails from 'expo-video-thumbnails';

const thumbnailResult = await VideoThumbnails.getThumbnailAsync(videoUri, {
  time: startTime * 1000,
  quality: 0.8,
});
```

### Database Operations
SQLite integration for local data storage:

```typescript
// Create video
const videoId = await createVideo({
  name: 'My Video',
  description: 'Video description',
  videoUri: 'file://path/to/video.mp4',
  thumbnailUri: 'file://path/to/thumbnail.jpg',
  duration: 30,
  startTime: 0,
  endTime: 30,
});
```

## 📋 Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint
- `npm run reset-project` - Reset to clean project state

## 🔧 Configuration

### Environment Setup
1. Install Expo CLI globally:
   ```bash
   npm install -g @expo/cli
   ```

2. Create Expo account and login:
   ```bash
   npx expo login
   ```

### iOS Setup
- Install Xcode from App Store
- Install iOS Simulator
- Run `npx expo run:ios`

### Android Setup
- Install Android Studio
- Set up Android Emulator
- Run `npx expo run:android`

## 🎨 Customization

### Theming
The app uses a dark theme with customizable colors defined in `constants/theme.ts`:

```typescript
export const colors = {
  primary: '#3B82F6',
  secondary: '#6B7280',
  background: '#000000',
  surface: '#1F2937',
  // ... more colors
};
```

### Adding New Features
1. Create component in appropriate directory
2. Add TypeScript types in `@types/components.d.ts`
3. Update navigation in `app/_layout.tsx`
4. Add database operations if needed

## 🐛 Troubleshooting

### Common Issues

1. **Video trimming not working**
   - Ensure `expo-trim-video` is properly installed
   - Check video file permissions
   - Verify video format compatibility

2. **Thumbnail generation fails**
   - Check video file integrity
   - Ensure sufficient device storage
   - Verify video format support

3. **Database errors**
   - Clear app data and restart
   - Check SQLite initialization
   - Verify data migration scripts

### Debug Mode
Enable debug mode by setting `__DEV__ = true` in your environment.

## 📱 Screenshots

*Add screenshots of your app here*

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo](https://expo.dev) for the amazing development platform
- [expo-trim-video](https://github.com/yemirhan/expo-trim-video) for video trimming functionality
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) for smooth animations
- [NativeWind](https://www.nativewind.dev/) for Tailwind CSS support

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the [Expo documentation](https://docs.expo.dev/)
- Join the [Expo Discord community](https://chat.expo.dev)

---

Made with ❤️ using Expo and React Native