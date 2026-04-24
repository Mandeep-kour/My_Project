# Stokent - Staking Dashboard

A professional cryptocurrency staking dashboard built with HTML, CSS, and JavaScript. This dashboard replicates the design and functionality of a modern staking platform.

## Features

- 🎨 **Modern Dark Theme UI** - Professional gradient-based design with purple/blue color scheme
- 📊 **Top Staking Assets** - Display Ethereum, BNB Chain, and Polygon staking options
- 💰 **Active Staking Management** - View and manage your stake positions
- 📈 **Real-time Charts** - Animated SVG charts showing price trends
- 💳 **Portfolio Overview** - Liquid staking portfolio tracking
- 🎯 **Responsive Design** - Works on desktop, tablet, and mobile devices
- ⚡ **Interactive Elements** - Smooth animations and interactive buttons

## File Structure

```
My_Project/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling with responsive design
├── script.js       # JavaScript interactivity
└── README.md       # This file
```

## Getting Started

1. **Open in Browser**
   - Simply open `index.html` in your web browser
   - No build process or dependencies required

2. **Live Server (Optional)**
   - For better development experience, use VS Code's Live Server extension
   - Right-click `index.html` → Open with Live Server

## Features Overview

### Sidebar Navigation
- Dashboard menu with icons
- Asset summary showing portfolio holdings
- Quick access to staking providers
- "Activate Super" premium button

### Main Content Area
- **Top Staking Assets** - Three cards showing:
  - Reward rates
  - 24-hour price changes
  - Animated trend charts
  
- **Active Stakings** - Detailed view of your stake:
  - Current reward balance
  - Momentum, General, Risk, and Reward stats
  - Upgrade and Unstake buttons

### Right Sidebar
- Liquid Staking Portfolio section
- Investment Period selector (6 months / 4 months)
- Interactive slider
- Staking information (Min stake, Lock period, APY)

## Interactivity

- **Tab Switching** - Switch between Staking and Stakecoin
- **Navigation** - Click nav items to highlight them
- **Buttons** - Deposit, Connect Wallet, Upgrade, Unstake
- **Period Selection** - Choose staking period duration
- **Slider** - Adjust investment timeline
- **Real-time Updates** - Price data updates every 5 seconds
- **Notifications** - Toast notifications for user actions

## Customization

### Colors
Edit the CSS color values in `styles.css`:
- Primary gradient: `#5b6ef5` to `#7c3aed` (purple/blue)
- Background: `#0f1419` (dark)
- Accent: `#00d4aa` (teal), `#ff6b6b` (red)

### Data
- Modify mock data in `index.html` sections
- Update asset symbols and amounts
- Adjust percentages and values

### Layout
- Grid layouts are responsive and adjustable
- Modify `grid-template-columns` for different breakpoints

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers

## Performance

- No external dependencies (CDN-free)
- Lightweight CSS animations
- Optimized SVG charts
- Smooth 60fps animations

## Future Enhancements

- [ ] Real API integration for live data
- [ ] User authentication
- [ ] Wallet connection (MetaMask, WalletConnect)
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Advanced analytics charts
- [ ] Trading functionality

## License

Free to use and modify for personal or commercial projects.

---

Enjoy your staking dashboard! 🚀
