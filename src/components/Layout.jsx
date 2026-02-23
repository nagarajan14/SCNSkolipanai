import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
                <Outlet />
            </main>
            <footer className="mt-auto py-6 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 dark:text-slate-400 text-sm backdrop-blur-sm">
                <p>&copy; {new Date().getFullYear()} SCNS kollipannai. All rights reserved.</p>
            </footer>
        </div>
    );
}
