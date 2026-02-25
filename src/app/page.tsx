import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const featuredProperties = properties.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[500px] flex items-center justify-center text-white">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80"
              alt="Background"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-50"></div>
          </div>

          <div className="relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">ابحث عن منزل أحلامك اليوم</h1>
            <p className="text-xl md:text-2xl mb-8">نحن نساعدك في العثور على أفضل العقارات بأفضل الأسعار</p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <Link
                href="/properties"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md text-lg font-medium transition"
              >
                تصفح العقارات
              </Link>
              <Link
                href="/properties"
                className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-md text-lg font-medium transition"
              >
                ابحث عن إيجار
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">عقارات مميزة</h2>
            <p className="text-gray-600">اكتشف مجموعتنا المختارة من أفضل العقارات المتاحة حالياً</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/properties"
              className="inline-block border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-2 rounded-md font-medium transition"
            >
              عرض جميع العقارات
            </Link>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-blue-600 py-16 text-white" id="about">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">لماذا تختارنا؟</h2>
              <p className="text-blue-100">نحن نضع مصلحة عملائنا أولاً ونقدم خدمات احترافية</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.040L3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-11.622 9-11.622l-.382-.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">أمان وثقة</h3>
                <p className="text-blue-100">جميع العقارات لدينا موثقة ومفحوصة بدقة لضمان راحتك.</p>
              </div>
              <div>
                <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">أفضل الأسعار</h3>
                <p className="text-blue-100">نضمن لك الحصول على القيمة الحقيقية مقابل استثمارك.</p>
              </div>
              <div>
                <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">سرعة الإنجاز</h3>
                <p className="text-blue-100">فريقنا يعمل على مدار الساعة لإنهاء إجراءاتك في أسرع وقت.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
