import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] bg-[#F8F5EF] flex flex-col items-center justify-center px-6 text-center pt-20">
      <p className="text-xs uppercase tracking-[0.28em] text-[#A98748] font-semibold">404</p>
      <h1 className="font-display text-5xl sm:text-6xl text-[#4A1026] mt-2">Page Not Found</h1>
      <p className="text-sm text-[#171514]/75 mt-3 max-w-md">
        The celebration page you are looking for may have moved or been updated.
      </p>
      <Link
        to="/"
        className="mt-7 bg-[#4A1026] text-[#E8D7B5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35]"
      >
        Return Home
      </Link>
    </div>
  );
}
