import './globals.css';import Navbar from '@/components/Navbar';import Footer from '@/components/Footer';import {Toaster} from 'sonner';
export const metadata={title:'MentorLagbe | Find the right tutor',description:'Find trusted tutors and mentorship in Bangladesh.'};
export default function RootLayout({children}){return <html lang="en"><body><Navbar/>{children}<Footer/><Toaster richColors position="top-right"/></body></html>}
