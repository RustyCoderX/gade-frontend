import React, { useState, useMemo } from 'react';
import { Search, Filter, BookOpen, AlertTriangle, Shield, Scale } from 'lucide-react';

interface IPCSection {
  section: string;
  title: string;
  description: string;
  punishment: string;
  category: string;
  isCognizable: boolean;
  isBailable: boolean;
}

const IPCReference: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('section');

  const ipcSections: IPCSection[] = [
    {
      section: '302',
      title: 'Punishment for murder',
      description: 'Whoever commits murder shall be punished with death, or imprisonment for life, and shall also be liable to fine.',
      punishment: 'Death or Life imprisonment + Fine',
      category: 'Offences against Human Body',
      isCognizable: true,
      isBailable: false
    },
    {
      section: '420',
      title: 'Cheating and dishonestly inducing delivery of property',
      description: 'Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person...',
      punishment: 'Imprisonment up to 7 years + Fine',
      category: 'Property Offences',
      isCognizable: false,
      isBailable: true
    },
    {
      section: '498A',
      title: 'Husband or relative subjecting woman to cruelty',
      description: 'Whoever, being the husband or the relative of the husband of a woman, subjects such woman to cruelty...',
      punishment: 'Imprisonment up to 3 years + Fine',
      category: 'Offences against Human Body',
      isCognizable: true,
      isBailable: false
    },
    {
      section: '354',
      title: 'Assault or criminal force to woman with intent to outrage her modesty',
      description: 'Whoever assaults or uses criminal force to any woman, intending to outrage or knowing it to be likely...',
      punishment: 'Imprisonment up to 5 years + Fine',
      category: 'Offences against Human Body',
      isCognizable: true,
      isBailable: false
    },
    {
      section: '376',
      title: 'Punishment for rape',
      description: 'Whoever commits rape shall be punished with rigorous imprisonment of either description for a term...',
      punishment: 'Rigorous imprisonment 10 years to life',
      category: 'Offences against Human Body',
      isCognizable: true,
      isBailable: false
    },
    {
      section: '279',
      title: 'Rash driving or riding on a public way',
      description: 'Whoever drives any vehicle, or rides, on any public way in a manner so rash or negligent...',
      punishment: 'Imprisonment up to 6 months + Fine up to 1000',
      category: 'Public Nuisance',
      isCognizable: true,
      isBailable: true
    },
    {
      section: '323',
      title: 'Punishment for voluntarily causing hurt',
      description: 'Whoever voluntarily causes hurt shall be punished with imprisonment of either description for a term...',
      punishment: 'Imprisonment up to 1 year + Fine up to 1000',
      category: 'Offences against Human Body',
      isCognizable: true,
      isBailable: true
    },
    {
      section: '506',
      title: 'Punishment for criminal intimidation',
      description: 'Whoever commits the offence of criminal intimidation shall be punished with imprisonment...',
      punishment: 'Imprisonment up to 2 years + Fine',
      category: 'Offences against Human Body',
      isCognizable: false,
      isBailable: true
    }
  ];

  const categories = [...new Set(ipcSections.map(section => section.category))];

  const filteredAndSortedSections = useMemo(() => {
    let filtered = ipcSections.filter(section => {
      const matchesSearch = 
        section.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
        section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        section.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || section.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'section') {
        return parseInt(a.section) - parseInt(b.section);
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });
  }, [searchTerm, selectedCategory, sortBy, ipcSections]);

  const highlightText = (text: string, searchTerm: string) => {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-gold-primary text-navy-primary px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Offences against Human Body': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'Property Offences': return <Shield className="w-5 h-5 text-blue-500" />;
      case 'Public Nuisance': return <Scale className="w-5 h-5 text-yellow-500" />;
      default: return <BookOpen className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold text-navy-primary mb-4">
          IPC Section Reference
        </h2>
        <p className="text-xl text-text-secondary max-w-3xl mx-auto">
          Comprehensive reference of Indian Penal Code sections with detailed descriptions, 
          punishments, and legal classifications for quick lookup and understanding.
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 animate-scale-in">
        <div className="grid md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search sections, titles, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-accent-primary focus:outline-none transition-colors duration-300"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-accent-primary focus:outline-none transition-colors duration-300 appearance-none"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-accent-primary focus:outline-none transition-colors duration-300"
            >
              <option value="section">Sort by Section Number</option>
              <option value="title">Sort by Title</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-text-secondary">
          Showing {filteredAndSortedSections.length} of {ipcSections.length} sections
        </p>
      </div>

      {/* IPC Sections Table */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-navy-primary text-white">
              <tr>
                <th className="px-6 py-4 text-left font-bold">Section</th>
                <th className="px-6 py-4 text-left font-bold">Title & Description</th>
                <th className="px-6 py-4 text-left font-bold">Punishment</th>
                <th className="px-6 py-4 text-left font-bold">Classification</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedSections.map((section, index) => (
                <tr
                  key={section.section}
                  className={`border-b border-gray-200 hover:bg-gray-50 transition-colors duration-300 animate-fade-in ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <td className="px-6 py-6">
                    <div className="flex items-center space-x-2">
                      {getCategoryIcon(section.category)}
                      <span className="bg-navy-primary text-white px-3 py-1 rounded-full font-bold text-sm">
                        {section.section}
                      </span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-6">
                    <div className="space-y-2">
                      <h3 className="font-bold text-navy-primary text-lg">
                        {highlightText(section.title, searchTerm)}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {highlightText(section.description, searchTerm)}
                      </p>
                    </div>
                  </td>
                  
                  <td className="px-6 py-6">
                    <span className="bg-red-100 text-red-800 px-3 py-2 rounded-lg font-medium text-sm">
                      {section.punishment}
                    </span>
                  </td>
                  
                  <td className="px-6 py-6">
                    <div className="space-y-2">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        section.isCognizable 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {section.isCognizable ? 'Cognizable' : 'Non-Cognizable'}
                      </span>
                      <br />
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        section.isBailable 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {section.isBailable ? 'Bailable' : 'Non-Bailable'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredAndSortedSections.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-secondary mb-2">No sections found</h3>
          <p className="text-text-secondary">Try adjusting your search terms or filters.</p>
        </div>
      )}

      {/* Legend */}
      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="font-bold text-navy-primary mb-4">Understanding Classifications</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold mb-2">Cognizable vs Non-Cognizable:</h4>
            <p><strong>Cognizable:</strong> Police can arrest without warrant and investigate without court permission.</p>
            <p><strong>Non-Cognizable:</strong> Police cannot arrest without warrant; court permission required for investigation.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Bailable vs Non-Bailable:</h4>
            <p><strong>Bailable:</strong> Accused has right to bail; police/court must grant bail.</p>
            <p><strong>Non-Bailable:</strong> Bail is at court's discretion; not a guaranteed right.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPCReference;