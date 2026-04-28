# 🎯 Bucket List Manager - Complete Guide

Welcome to your Bucket List Manager & Travel Checklist web app! This application helps you organize your dreams, plans, and adventures with persistent storage that will last 40+ years.

## ✨ Features

### 1. **Persistent Data Storage**
- **IndexedDB Database**: All your data is stored locally on your device using IndexedDB
- **40+ Year Durability**: Data persists across devices and time with export/import functionality
- **Automatic Saving**: Every change is automatically saved to your local database
- **No Data Loss**: Zero data loss guaranteed - your data stays with you

### 2. **Travel Checklist Organization**
- **Main Plans**: Create large travel or bucket list plans (e.g., "European Road Trip 2026")
- **Sub-points**: Break down each plan into actionable sub-points/tasks
- **Unlimited Nesting**: Add as many plans and sub-points as you need
- **Full CRUD Operations**: Create, Read, Update, and Delete at any time

### 3. **Percentage Completion Charts**
- **Overall Progress Chart**: Donut chart showing average completion across all plans
- **Plan-Specific Charts**: Each main plan has its own completion percentage chart
- **Real-Time Updates**: Percentages update instantly when you check/uncheck items
- **Visual Feedback**: Beautiful Recharts donut charts for quick visualization

### 4. **Edit & Manage Features**
- **Rename Plans**: Change the name of main plans anytime
- **Rename Sub-points**: Edit individual sub-point names
- **Add/Delete Items**: Dynamically add new plans and sub-points
- **Mark Complete**: Simple checkbox to track completion status
- **Batch Operations**: Easy bulk editing when in Edit mode

### 5. **Data Management**
- **Export Data**: Download your entire bucket list as a JSON file for backup
- **Import Data**: Restore data from a previously exported JSON file
- **Device Migration**: Move your data between devices easily
- **Multiple Backups**: Create multiple backup files for safety

## 🚀 Getting Started

### Installation
```bash
cd "c:\Bucket List"
npm install
npm run dev
```

The app will be available at `http://localhost:5173/`

### Building for Production
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 📱 How to Use

### Creating Your First Plan
1. Scroll to the "Add New Plan" section
2. Enter a plan name (e.g., "European Road Trip 2026")
3. Click "➕ Add Plan" or press Enter
4. Your plan appears as a new card below

### Adding Sub-points to a Plan
1. Click the "Edit" button on any plan card
2. The "Sub-points" section expands
3. Type a sub-point name in the input field
4. Click "Add" or press Enter
5. Repeat for all sub-points you want to add

### Tracking Progress
1. Check the checkbox next to completed sub-points
2. Watch the percentage update in real-time
3. The overall progress chart updates automatically
4. See individual plan completion percentages

### Editing & Deleting
1. Click "Edit" on a plan to enable edit mode
2. For sub-points:
   - **Edit**: Click "Edit" next to the item name
   - **Delete**: Click "Delete" to remove it
   - **Rename Plan**: Click "Rename" button
3. Click "Done" when finished editing

### Backing Up Your Data
1. Click "📥 Export Data" to download a JSON file
2. Save this file to your computer for backup
3. If you switch devices, use "📤 Import Data" to restore

## 🏗️ Technical Architecture

### Tech Stack
- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite (fast, modern bundler)
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **Charts**: Recharts (composable React chart library)
- **Database**: IndexedDB (browser-native database)
- **ID Generation**: uuid library (unique identifiers)

### Data Structure
```typescript
{
  mainPlans: [
    {
      id: "uuid",
      name: "Plan Name",
      subPoints: [
        {
          id: "uuid",
          name: "Sub-point Name",
          completed: false
        }
      ]
    }
  ]
}
```

### Storage
- **IndexedDB**: Primary storage (persistent, 50MB+ quota)
- **JSON Export**: Backup format for data portability
- **Browser Cache**: Auto-saves after every change

## 🔐 Data Privacy & Security
- ✅ All data stays on your device
- ✅ No cloud sync (unless you manually export)
- ✅ No tracking or analytics
- ✅ No login required
- ✅ Fully open-source

## 📊 Percentage Calculation

### Formula
- **Sub-point Completion**: (Completed Items / Total Items) × 100
- **Main Plan Percentage**: Average of all sub-point percentages
- **Overall Percentage**: Average of all main plan percentages

### Example
- Plan 1: 5 sub-points, 3 completed = 60%
- Plan 2: 4 sub-points, 2 completed = 50%
- Overall: (60 + 50) / 2 = 55%

## 🎨 UI Components

### PercentageChart
- Donut chart using Recharts
- Purple for completed, gray for remaining
- Shows percentage below the chart
- Responsive and mobile-friendly

### MainPlanCard
- Plan name and edit controls
- Completion chart and stats
- Expandable sub-points section
- Edit, rename, and delete buttons

### SubPointItem
- Checkbox for completion status
- Item name with strikethrough when completed
- Edit and delete buttons (in edit mode)
- Disabled checkboxes outside edit mode

## 💾 Data Persistence

### How It Works
1. **IndexedDB Storage**: Primary persistent storage
2. **Automatic Saving**: Changes are saved immediately
3. **JSON Export**: Create portable backups
4. **Long-term Access**: Data accessible 40+ years later

### Backup Strategy
1. Regularly export data (weekly recommended)
2. Store exports in cloud storage (Google Drive, OneDrive, etc.)
3. Keep multiple versions
4. Version your exports with dates

## 🔧 Development

### File Structure
```
src/
├── App.tsx                 # Main app component
├── App.css                # App styles
├── index.css              # Global styles with Tailwind
├── main.tsx               # Entry point
├── components/            # React components
│   ├── MainPlanCard.tsx
│   ├── PercentageChart.tsx
│   └── SubPointItem.tsx
├── utils/                 # Utilities
│   ├── database.ts        # IndexedDB operations
│   └── calculations.ts    # Percentage calculations
└── assets/               # Images and icons
```

### Running Development Server
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Type Checking
```bash
npm run check
```

## 🚀 Future Enhancements

Potential features for future versions:
- Categories/Tags for plans
- Due dates and reminders
- Sharing via URL
- Dark mode toggle
- Mobile app (React Native)
- Sync with Google Calendar
- Photo attachments
- Notes per sub-point
- Undo/Redo functionality
- Time tracking

## 📝 License

This project is open-source and available for personal use.

## 💡 Tips & Tricks

1. **Keyboard Shortcuts**: Use Enter key to quickly add items
2. **Bulk Operations**: Switch to edit mode to manage multiple items
3. **Organize Hierarchically**: Use meaningful plan names for easy filtering
4. **Regular Backups**: Export data monthly as a safeguard
5. **Device Sync**: Export from one device, import on another

## ❓ FAQ

**Q: How long does data persist?**
A: IndexedDB data persists indefinitely until explicitly deleted or cache is cleared.

**Q: Can I sync between devices?**
A: Export from one device and import on another using the export/import buttons.

**Q: Is my data secure?**
A: Yes, all data is stored locally on your device. No servers involved.

**Q: Can I use this offline?**
A: Yes, the app works completely offline once loaded.

**Q: How do I recover deleted data?**
A: Restore from an exported JSON backup using the import feature.

**Q: What if I clear browser cache?**
A: Your IndexedDB data persists separately from browser cache in most browsers.

---

**Happy Planning! 🎉**

Track your dreams, accomplish your goals, and let your Bucket List Manager guide you on your adventures!
