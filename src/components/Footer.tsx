const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">عقاراتي</h3>
            <p className="text-gray-400">
              نحن نقدم أفضل الحلول العقارية لعملائنا، ونساعدهم في العثور على منزل أحلامهم أو الاستثمار المثالي.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition">الرئيسية</a></li>
              <li><a href="/properties" className="hover:text-white transition">العقارات</a></li>
              <li><a href="/#about" className="hover:text-white transition">عن الشركة</a></li>
              <li><a href="/#contact" className="hover:text-white transition">اتصل بنا</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">اتصل بنا</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <span>القاهرة، مصر</span>
              </li>
              <li className="flex items-center">
                <span>+20 123 456 789</span>
              </li>
              <li className="flex items-center">
                <span>info@aqarati.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>© {new Date().getFullYear()} عقاراتي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
