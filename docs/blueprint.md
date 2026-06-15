# **App Name**: GastroConnect

## Core Features:

- Digital Order Registry: Streamlined interface for table selection and real-time order registration using Firestore synchronization.
- Real-time Kitchen Stream: Live visualization dashboard for the kitchen staff to monitor, claim, and update order statuses instantly.
- AI Table Assistant: Uses a tool to intelligently suggest menu pairings and upsells based on the current order context to increase ticket value.
- Multi-Document Invoicing: Integrated generation of official receipts (boletas) and invoices (facturas) using registered client data.
- Client Data Hub: Managed Firestore database for quick retrieval of recurring customer details and billing preferences.
- Comprehensive Document History: Archived records of all previous billing documents for auditing and client re-prints.
- Access Control & Deployment: Secure access via Firebase Authentication. Hosted on Firebase. View deployment at: [Deploy URL] and source at: [GitHub Repo URL].

## Style Guidelines:

- Primary color: Sophisticated Amber (#E3AC66) to evoke a professional culinary warmth.
- Background color: Deep Obsidian-Grain (#24211D), providing a dark, high-contrast palette for professional service environments.
- Accent color: Spiced Cinnabar (#E35847), used for alerts, status indicators, and key calls to action.
- Font pairing: 'Playfair' (serif) for sophisticated headlines and 'PT Sans' (sans-serif) for high-readability body text and data grids.
- Thin-line, geometric icons representing service tools, tables, and document management.
- Grid-based modular dashboard that prioritizes live data streams and fast-action billing panels.
- Fluid, low-latency micro-transitions to indicate Firestore state changes in real-time.