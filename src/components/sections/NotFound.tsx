/** Body of the 404 page: what happened, and the way back home. */
const NotFound = () => (
  <main className="min-h-[70svh] flex flex-col items-center justify-center gap-4 px-5 text-center">
    <p className="font-kalam text-7xl text-gray-400 dark:text-gray-500">404</p>
    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
      This page doesn't exist
    </h1>
    <p className="text-gray-600 dark:text-gray-400">
      The link may be broken, or the page may have moved.
    </p>
    <a
      href="/"
      className="mt-4 px-6 py-3 rounded-lg font-medium bg-gray-900 text-white hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white transition-colors duration-200"
    >
      Back to the homepage
    </a>
  </main>
);

export default NotFound;
