import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white text-xs text-[#737B91]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>&copy; {new Date().getFullYear()} EVOTRIX &mdash; Digital Design Store</p>
        <div className="flex flex-wrap gap-5">
          <Link href="/shop" className="hover:text-[#101426]">
            Catalog
          </Link>
          <Link href="/orders" className="hover:text-[#101426]">
            My Orders
          </Link>
          <Link href="/admin/login" className="hover:text-[#101426]">
            Admin
          </Link>
          <Link href="/privacy-policy" className="hover:text-[#101426]">
            Privacy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-[#101426]">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
