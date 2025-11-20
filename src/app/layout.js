import './globals.css';

export const metadata = {
    title: 'Flight Tracker',
    description: 'Track your flights easily',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
