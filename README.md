# 🎯 Bucket List Manager & Travel Checklist

A beautiful, persistent web application for managing your bucket list, travel plans, and adventures with 40+ years of data persistence.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite)

## ✨ Features

- 🎯 **Main Plans & Sub-points**: Organize your goals hierarchically
- 📊 **Real-time Percentage Charts**: Visual progress tracking with Recharts
- 💾 **Persistent Storage**: IndexedDB for 40+ year data durability
- 📤 **Export/Import**: Backup and restore data as JSON
- ✏️ **Full CRUD Operations**: Create, edit, and delete plans and tasks
- ✅ **Completion Tracking**: Mark items complete and watch percentages update
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🎨 **Beautiful UI**: Built with Tailwind CSS for a modern look
- 🚀 **Zero Setup**: Works offline, no backend required

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Navigate to project directory
cd "c:\Bucket List"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📖 Usage

### Create a Plan
1. Enter a plan name in the "Add New Plan" input
2. Click "➕ Add Plan" or press Enter
3. Your plan appears as a new card

### Add Sub-points
1. Click "Edit" on a plan card
2. Expand the "Sub-points" section
3. Enter sub-point name and click "Add"
4. Repeat for more items

### Track Progress
- Check boxes to mark items complete
- Watch percentages update in real-time
- View overall progress at the top

### Manage Data
- Click "📥 Export Data" to download JSON backup
- Click "📤 Import Data" to restore from backup
- Use on multiple devices with import/export

## 🏗️ Project Structure

```
src/
├── App.tsx                      # Main application
├── components/
│   ├── MainPlanCard.tsx        # Plan card component
│   ├── PercentageChart.tsx     # Donut chart component
│   └── SubPointItem.tsx        # Sub-point item component
├── utils/
│   ├── database.ts             # IndexedDB operations
│   └── calculations.ts         # Percentage calculations
├── App.css                      # App styles
├── index.css                    # Global styles
└── main.tsx                     # Entry point
```

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Styling |
| **Recharts** | Data visualization |
| **IndexedDB** | Persistent storage |
| **uuid** | Unique IDs |

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔌 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run check     # Run TypeScript type checking
npm run lint      # Run ESLint
```

## 💾 Data Storage

### How It Works
- **IndexedDB**: Browser-based database storing JSON data
- **Auto-save**: Every change is automatically persisted
- **40+ Years**: Data survives device changes with export/import
- **Offline**: Works completely offline after initial load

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
          name: "Sub-point",
          completed: false
        }
      ]
    }
  ]
}
```

## 📊 Percentage Calculation

```
Sub-point % = (Completed / Total) × 100
Plan % = Average of all sub-point percentages  
Overall % = Average of all plan percentages
```

## 🎨 UI Components

### PercentageChart
Beautiful donut charts showing completion progress
- Purple for completed portion
- Gray for remaining
- Real-time updates

### MainPlanCard
Main plan display with:
- Plan name and completion chart
- Statistics (total sub-points, completed)
- Edit/Rename/Delete controls
- Expandable sub-points list

### SubPointItem
Individual task display with:
- Checkbox for completion
- Item name with strikethrough when done
- Edit and Delete buttons
- Real-time percentage sync

## 🔐 Privacy & Security

✅ All data stored locally on your device  
✅ No cloud sync or analytics  
✅ No login or authentication required  
✅ No external API calls  
✅ 100% open source  

## 📱 Browser Support

| Browser | Status |
|---------|--------|
| Chrome/Edge | ✅ Full support |
| Firefox | ✅ Full support |
| Safari | ✅ Full support |
| Opera | ✅ Full support |

## 🤝 Contributing

This project is open for suggestions and improvements!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 📚 Additional Resources

- [Full Guide](./BUCKET_LIST_GUIDE.md) - Comprehensive user guide
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)

## 🎯 Roadmap

Future features under consideration:
- [ ] Dark mode
- [ ] Due dates & reminders
- [ ] Categories and tags
- [ ] Photo attachments
- [ ] Time tracking
- [ ] Cloud sync option
- [ ] Mobile app

## 💬 Support

For issues or questions, please open an issue in the repository.

---

**Created with ❤️ for your dreams and adventures**

Start building your bucket list today! 🚀

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
