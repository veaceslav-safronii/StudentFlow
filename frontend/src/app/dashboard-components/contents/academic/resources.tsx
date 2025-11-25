import { useState } from 'react';
import { heroIconsMap, tablerIconMap } from '@/public/icons';
import SectionHeader from 'src/app/global-components/section-header';

type Resource = {
  id: string;
  title: string;
  description: string;
  type: 'book' | 'article' | 'video' | 'tool' | 'template' | 'website';
  url: string;
  fileSize?: string;
  lastUpdated: string;
  category: string;
  tags: string[];
};

const resources: Resource[] = [
  {
    id: 'res-1',
    title: 'Design Principles Handbook',
    description: 'A comprehensive guide to fundamental design principles and best practices.',
    type: 'book',
    url: '#',
    fileSize: '4.2 MB',
    lastUpdated: '2024-04-15',
    category: 'Design',
    tags: ['design', 'principles', 'fundamentals']
  },
  {
    id: 'res-2',
    title: 'Typography Style Guide',
    description: 'Learn proper typography techniques and style guidelines for effective design.',
    type: 'article',
    url: '#',
    fileSize: '2.1 MB',
    lastUpdated: '2024-03-22',
    category: 'Design',
    tags: ['typography', 'style', 'design']
  },
  {
    id: 'res-3',
    title: 'Color Theory Workshop Recording',
    description: 'Video recording of the color theory workshop from Spring 2024.',
    type: 'video',
    url: '#',
    fileSize: '156 MB',
    lastUpdated: '2024-02-18',
    category: 'Design',
    tags: ['color', 'theory', 'workshop', 'video']
  },
  {
    id: 'res-4',
    title: 'UI/UX Research Templates',
    description: 'Collection of templates for conducting user research and usability testing.',
    type: 'template',
    url: '#',
    fileSize: '3.7 MB',
    lastUpdated: '2024-05-01',
    category: 'UX/UI',
    tags: ['ux', 'ui', 'research', 'templates']
  },
  {
    id: 'res-5',
    title: 'Web Development Best Practices',
    description: 'Current industry standards and best practices for modern web development.',
    type: 'article',
    url: '#',
    fileSize: '1.8 MB',
    lastUpdated: '2024-04-28',
    category: 'Development',
    tags: ['web', 'development', 'coding', 'practices']
  },
  {
    id: 'res-6',
    title: 'Figma Starter Kit',
    description: 'A collection of Figma templates and components for UI/UX design projects.',
    type: 'tool',
    url: '#',
    fileSize: '8.5 MB',
    lastUpdated: '2024-03-10',
    category: 'Tools',
    tags: ['figma', 'design', 'template', 'ui']
  },
  {
    id: 'res-7',
    title: 'Digital Illustration Techniques',
    description: 'Advanced techniques and tips for digital illustration and artwork.',
    type: 'book',
    url: '#',
    fileSize: '5.3 MB',
    lastUpdated: '2024-01-15',
    category: 'Design',
    tags: ['illustration', 'digital', 'art']
  },
  {
    id: 'res-8',
    title: 'Academic Writing Guidelines',
    description: 'Rules and guidelines for effective academic writing and research papers.',
    type: 'article',
    url: '#',
    fileSize: '1.2 MB',
    lastUpdated: '2024-02-05',
    category: 'Academic',
    tags: ['writing', 'academic', 'research']
  },
  {
    id: 'res-9',
    title: 'Adobe Creative Cloud Tutorials',
    description: 'Collection of tutorials for various Adobe Creative Cloud applications.',
    type: 'website',
    url: 'https://helpx.adobe.com/creative-cloud/tutorials-explore.html',
    lastUpdated: '2024-05-10',
    category: 'Tools',
    tags: ['adobe', 'creative cloud', 'tutorials', 'design']
  },
  {
    id: 'res-10',
    title: 'Design Project Case Studies',
    description: 'Real-world case studies from successful design projects and campaigns.',
    type: 'book',
    url: '#',
    fileSize: '6.8 MB',
    lastUpdated: '2024-03-18',
    category: 'Design',
    tags: ['case studies', 'projects', 'design']
  },
  {
    id: 'res-11',
    title: 'Thesis Statement Generator',
    description: 'Online tool to help create strong thesis statements for research papers.',
    type: 'tool',
    url: '#',
    lastUpdated: '2024-04-12',
    category: 'Academic',
    tags: ['thesis', 'writing', 'academic', 'tool']
  },
  {
    id: 'res-12',
    title: 'Presentation Template Pack',
    description: 'Professional templates for academic and professional presentations.',
    type: 'template',
    url: '#',
    fileSize: '12.3 MB',
    lastUpdated: '2024-02-28',
    category: 'Academic',
    tags: ['presentation', 'templates', 'slides']
  }
];

export default function Resources() {
  const DocumentTextIconComponent = heroIconsMap["HiDocumentText"];
  const FilterIconComponent = heroIconsMap["HiFunnel"];
  const SearchIconComponent = heroIconsMap["HiMagnifyingGlass"];
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Extract unique categories and types for filters
  const categories = ['all', ...Array.from(new Set(resources.map(res => res.category)))];
  const types = ['all', ...Array.from(new Set(resources.map(res => res.type)))];
  
  // Filter resources based on selected filters and search
  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    const matchesSearch = searchTerm === '' || 
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesType && matchesSearch;
  });
  
  // Get the appropriate icon for each resource type
  const getResourceTypeIcon = (type: string) => {
    switch(type) {
      case 'book':
        return heroIconsMap["HiBookOpen"];
      case 'article':
        return heroIconsMap["HiDocumentText"];
      case 'video':
        return heroIconsMap["HiFilm"];
      case 'tool':
        return heroIconsMap["HiWrenchScrewdriver"];
      case 'template':
        return heroIconsMap["HiSquare2Stack"];
      case 'website':
        return heroIconsMap["HiGlobeAlt"];
      default:
        return heroIconsMap["HiDocument"];
    }
  };

  return (
    <div className="flex flex-col gap-6 mx-8 text-white">
      <SectionHeader
        icon={DocumentTextIconComponent}
        title="Academic Resources"
      />
      
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search resources..."
            className="w-full bg-[#26232C] px-4 py-3 pl-10 rounded-md text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SearchIconComponent className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
        </div>
        
        <div className="flex gap-4">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#26232C] px-4 py-3 pl-10 rounded-md text-sm appearance-none pr-8"
            >
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            <FilterIconComponent className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          </div>
          
          <div className="relative">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-[#26232C] px-4 py-3 pl-10 rounded-md text-sm appearance-none pr-8"
            >
              {types.map((type, index) => (
                <option key={index} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
            <FilterIconComponent className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>
      
      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.length > 0 ? (
          filteredResources.map(resource => {
            const IconComponent = getResourceTypeIcon(resource.type);
            
            return (
              <div key={resource.id} className="bg-[#26232C] rounded-md overflow-hidden hover:shadow-lg transition-all">
                <div className={`h-2 ${
                  resource.category === 'Design' ? 'bg-blue-500' :
                  resource.category === 'UX/UI' ? 'bg-purple-500' :
                  resource.category === 'Development' ? 'bg-green-500' :
                  resource.category === 'Academic' ? 'bg-yellow-500' :
                  resource.category === 'Tools' ? 'bg-red-500' :
                  'bg-gray-500'
                }`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      {IconComponent && <IconComponent className="w-5 h-5 mr-2 text-gray-400" />}
                      <span className="text-xs uppercase bg-[#35323b] px-2 py-1 rounded">
                        {resource.type}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(resource.lastUpdated).toLocaleDateString()}
                    </div>
                  </div>
                  <h3 className="text-md font-medium mb-2">{resource.title}</h3>
                  <p className="text-sm text-gray-400 mb-4">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {resource.tags.slice(0, 2).map((tag, index) => (
                        <span key={index} className="text-xs bg-[#35323b] px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                      {resource.tags.length > 2 && (
                        <span className="text-xs bg-[#35323b] px-2 py-1 rounded">
                          +{resource.tags.length - 2}
                        </span>
                      )}
                    </div>
                    {resource.fileSize && (
                      <span className="text-xs text-gray-400">{resource.fileSize}</span>
                    )}
                  </div>
                  <div className="mt-4">
                    <a 
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-[#35323b] hover:bg-[#45424b] py-2 rounded-md text-sm transition-colors"
                    >
                      {resource.type === 'website' ? 'Visit Website' : 'Download Resource'}
                    </a>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="md:col-span-2 lg:col-span-3 py-10 text-center text-gray-400">
            No resources found matching your criteria. Try adjusting your filters.
          </div>
        )}
      </div>
      
      {/* Featured Resources Section */}
      <div className="mt-6">
        <h2 className="text-xl font-medium mb-4">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Design Fundamentals Collection */}
          <div className="bg-gradient-to-r from-[#26232C] to-[#2a2732] rounded-md p-6">
            <h3 className="text-lg font-medium mb-2">Design Fundamentals</h3>
            <p className="text-sm text-gray-400 mb-4">Essential resources for mastering design principles, typography, and color theory.</p>
            <ul className="text-sm space-y-2 mb-4">
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                Design Principles Handbook
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                Typography Style Guide
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                Color Theory Workshop
              </li>
            </ul>
            <button className="text-sm bg-[#35323b] hover:bg-[#45424b] py-2 px-4 rounded-md transition-colors">
              View Collection
            </button>
          </div>
          
          {/* Academic Writing Collection */}
          <div className="bg-gradient-to-r from-[#26232C] to-[#2a2732] rounded-md p-6">
            <h3 className="text-lg font-medium mb-2">Academic Success</h3>
            <p className="text-sm text-gray-400 mb-4">Tools and guides for effective academic writing, research, and presentations.</p>
            <ul className="text-sm space-y-2 mb-4">
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-2"></div>
                Academic Writing Guidelines
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-2"></div>
                Thesis Statement Generator
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-2"></div>
                Presentation Template Pack
              </li>
            </ul>
            <button className="text-sm bg-[#35323b] hover:bg-[#45424b] py-2 px-4 rounded-md transition-colors">
              View Collection
            </button>
          </div>
          
          {/* Digital Tools Collection */}
          <div className="bg-gradient-to-r from-[#26232C] to-[#2a2732] rounded-md p-6">
            <h3 className="text-lg font-medium mb-2">Digital Tools</h3>
            <p className="text-sm text-gray-400 mb-4">Software tutorials and resources for mastering essential design applications.</p>
            <ul className="text-sm space-y-2 mb-4">
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-2"></div>
                Figma Starter Kit
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-2"></div>
                Adobe Creative Cloud Tutorials
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-2"></div>
                Digital Illustration Techniques
              </li>
            </ul>
            <button className="text-sm bg-[#35323b] hover:bg-[#45424b] py-2 px-4 rounded-md transition-colors">
              View Collection
            </button>
          </div>
        </div>
      </div>
      
      {/* Request Resources Section */}
      <div className="bg-[#26232C] p-6 rounded-md mt-6">
        <h3 className="text-lg font-medium mb-4">Need Additional Resources?</h3>
        <p className="text-sm text-gray-400 mb-4">
          Can't find what you're looking for? Submit a request for specific academic resources or materials.
        </p>
        <button className="text-sm bg-[#35323b] hover:bg-[#45424b] py-2 px-4 rounded-md transition-colors">
          Request Resources
        </button>
      </div>
    </div>
  );
}