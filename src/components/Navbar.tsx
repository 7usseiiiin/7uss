import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              عقاراتي
            </Link>
          </div>
          <div className="hidden md:flex space-x-reverse space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
              الرئيسية
            </Link>
            <Link href="/properties" className="text-gray-700 hover:text-blue-600 font-medium">
              العقارات
            </Link>
            <Link href="/#about" className="text-gray-700 hover:text-blue-600 font-medium">
              عن الشركة
            </Link>
            <Link href="/#contact" className="text-gray-700 hover:text-blue-600 font-medium">
              اتصل بنا
            </Link>
          </div>
          <div className="flex items-center">
            <Link
              href="/properties"
              className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition duration-300"
            >
              أضف عقارك
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
