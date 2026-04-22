import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { properties } from '@/data/properties';
import { notFound } from 'next/navigation';
import Image from 'next/image';

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = properties.find((p) => p.id === parseInt(id));

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-grow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Image and Details */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                <div className="relative h-[400px] w-full">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-bold mb-2">
                        {property.category} - {property.type}
                      </span>
                      <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
                      <p className="text-gray-500 mt-2 flex items-center">
                        <svg className="h-5 w-5 ml-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {property.location}
                      </p>
                    </div>
                    <div className="text-3xl font-bold text-blue-600">
                      {property.price.toLocaleString('ar-EG')} ج.م
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 border-y py-6 mb-6">
                    <div className="text-center">
                      <p className="text-gray-500 text-sm">الغرف</p>
                      <p className="text-xl font-bold">{property.rooms}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500 text-sm">الحمامات</p>
                      <p className="text-xl font-bold">{property.bathrooms}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500 text-sm">المساحة</p>
                      <p className="text-xl font-bold">{property.area} م²</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h2 className="text-xl font-bold mb-4">وصف العقار</h2>
                    <p className="text-gray-600 leading-relaxed">
                      {property.description}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold mb-4">المميزات</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {property.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-gray-600">
                          <svg className="h-5 w-5 ml-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-1">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
