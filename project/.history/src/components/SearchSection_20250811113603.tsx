import React, { useState, useEffect } from "react";
import { Search, BookOpen, AlertCircle, CheckCircle } from "lucide-react";
import { fetchData } from "../ipc";  // your fetch helper

interface IPCSection {
  id: number;
  section: string;
  title: string;
  description: string;
  category: string;
  severity: 'high' | 'medium' | 'low';
}

const SearchSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [backendData, setBackendData] = useState<IPCSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchData('ipc/sections')  // Adjust if your backend endpoint differs
      .then(data => {
        setBackendData(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch data');
        setLoading(false);
        console.error('Fetch error:', err);
      });
  }, []);

  const filteredResults = backendData.filter(result => {
    const matchesSearch = result.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || result.category.toLowerCase() === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertCircle className="w-5 h-5 text-error" />;
      case 'medium': return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      default: return <CheckCircle className="w-5 h-5 text-success" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-l-error';
      case 'medium': return 'border-l-yellow-500';
      default: return 'border-l-success';
    }
  };

  if (loading) return <div className="text-center py-12">Loading IPC data...</div>;
  if (error) return <div className="text-center py-12 text-red-600">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold text-navy-primary mb-4">
          Search Legal Provisions
        </h2>
        <p className="text-xl text-text-secondary max-w-3xl mx-auto">
          Find relevant IPC sections quickly with our intelligent search system.
          Search by section number, keywords, or legal concepts.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8 animate-scale-in">
        <div className="relative max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search IPC sections, keywords, or legal concepts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-full focus:border-blue-accent-primary focus:outline-none transition-all duration-300 hover:border-gray-300 shadow-lg"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex justify-center mt-6 space-x-4">
          {['all', 'criminal', 'property', 'social'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                selectedFilter === filter
                  ? 'bg-blue-accent-primary text-white shadow-lg'
                  : 'bg-gray-200 text-text-secondary hover:bg-gray-300'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Search Results */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {filteredResults.map((result, index) => (
          <div
            key={result.id}
            className={`group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-l-4 ${getSeverityColor(result.severity)} animate-fade-in`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-navy-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                    {result.section}
                  </div>
                  {getSeverityIcon(result.severity)}
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    result.category === 'Criminal' ? 'bg-red-100 text-red-800' :
                    result.category === 'Property' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {result.category}
                  </span>
                </div>
                <BookOpen className="w-5 h-5 text-text-secondary group-hover:text-blue-accent-primary transition-colors duration-300" />
              </div>

              <h3 className="text-xl font-bold text-navy-primary mb-3 group-hover:text-blue-accent-primary transition-colors duration-300">
                {result.title}
              </h3>

              <p className="text-text-secondary leading-relaxed mb-4">
                {result.description}
              </p>

              <div className="flex items-center justify-between">
                <button className="text-blue-accent-primary hover:text-blue-accent-hover font-medium transition-colors duration-300 hover:underline">
                  Read Full Section
                </button>
                <div className="flex space-x-2">
                  <button className="bg-gray-100 hover:bg-gold-primary hover:text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105">
                    Save
                  </button>
                  <button className="bg-blue-accent-primary hover:bg-blue-accent-hover text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105">
                    Get Advice
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredResults.length === 0 && searchTerm && (
        <div className="text-center py-12 animate-fade-in">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-secondary mb-2">No results found</h3>
          <p className="text-text-secondary">Try searching with different keywords or browse our IPC reference.</p>
        </div>
      )}
    </div>
  );
};

export default SearchSection;
