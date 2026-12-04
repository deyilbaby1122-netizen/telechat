import {AppProvider, useApp} from './context/AppContext';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {FeaturesPage} from './pages/FeaturesPage';
import {PricingPage} from './pages/PricingPage';
import {AboutPage} from './pages/AboutPage';
import {BlogPage} from './pages/BlogPage';
import {BlogPostPage} from './pages/BlogPostPage';
import {ContactPage} from './pages/ContactPage';
import {LoginPage, ResetPasswordPage, SignUpPage} from './pages/AuthPages';
import {LaunchKitPage} from './pages/LaunchKitPage';
import {WorkspacePage} from './pages/WorkspacePage';

function AppRouter() {
  const {currentPath} = useApp();
  const normalized = currentPath.replace(/\/+$/, '') || '/';

  // Open directly into the fast ChatGPT-style TeleChat interface on / and /app
  if (normalized === '/' || normalized === '/app') {
    return <WorkspacePage />;
  }

  let page = <HomePage />;
  if (normalized === '/overview') page = <HomePage />;
  else if (normalized === '/features') page = <FeaturesPage />;
  else if (normalized === '/pricing') page = <PricingPage />;
  else if (normalized === '/about') page = <AboutPage />;
  else if (normalized === '/blog') page = <BlogPage />;
  else if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    page = <BlogPostPage slug={slug} />;
  } else if (normalized === '/contact') page = <ContactPage />;
  else if (normalized === '/launch-kit') page = <LaunchKitPage />;
  else if (normalized === '/login') page = <LoginPage />;
  else if (normalized === '/signup') page = <SignUpPage />;
  else if (normalized === '/reset-password') page = <ResetPasswordPage />;

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />
      <div className="flex-1">{page}</div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
