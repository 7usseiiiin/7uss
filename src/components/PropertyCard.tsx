import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/data/properties';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
      <div className="relative h-48">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-sm font-bold">
          {property.type}
        </div>
      </div>
      <div className="p-4">
        <div className="text-blue-600 font-bold text-xl mb-1">
          {property.price.toLocaleString('ar-EG')} ج.م
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 truncate">
          {property.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 flex items-center">
          <svg className="h-4 w-4 ml-1 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {property.location}
        </p>
        <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-4">
          <div className="flex items-center">
            <span className="font-bold ml-1">{property.rooms}</span> غرف
          </div>
          <div className="flex items-center">
            <span className="font-bold ml-1">{property.bathrooms}</span> حمام
          </div>
          <div className="flex items-center">
            <span className="font-bold ml-1">{property.area}</span> م²
          </div>
        </div>
        <Link
          href={`/properties/${property.id}`}
          className="mt-4 block w-full text-center bg-gray-100 text-gray-800 py-2 rounded font-medium hover:bg-gray-200 transition duration-300"
        >
          عرض التفاصيل
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
