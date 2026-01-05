import Link from 'next/link';

interface ModulePlaceholderProps {
  title: string;
  icon: string;
  description: string;
  features: string[];
  color: string;
}

export default function ModulePlaceholder({ 
  title, 
  icon, 
  description, 
  features, 
  color 
}: ModulePlaceholderProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/dashboard" className="text-blue-600 hover:text-blue-800 mr-4">
                ← Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <div className={`inline-flex p-6 ${color} rounded-full mb-6`}>
            <span className="text-6xl">{icon}</span>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">{description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span className="font-medium text-gray-900">{feature}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-500">This module is ready for implementation</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium">
              Configure Module
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}