import { Download, ExternalLink, FileText } from "lucide-react";
import type { DocumentItem } from "../../data/documents";

const DocumentCard = ({ document }: { document: DocumentItem }) => {
  const {
    title,
    description,
    filename,
    icon: Icon,
    tags,
    gradient,
    tagColor,
  } = document;
  const url = `/documents/${filename}`;

  return (
    <div className="border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md dark:shadow-black/40 transition-all duration-300 overflow-hidden group">
      {/* Header with gradient */}
      <div
        className={`bg-gradient-to-r ${gradient} p-4 text-white relative overflow-hidden`}
      >
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon className="w-6 h-6" />
            <h3 className="text-lg font-semibold">{title}</h3>
          </div>
          <FileText className="w-5 h-5 opacity-80" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-7">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`px-2 py-1 ${tagColor} text-gray-100 text-xs rounded-full`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 hover:border-gray-400 text-gray-700 dark:text-gray-300 rounded-lg transition-colors duration-200 text-sm font-medium group-hover:border-gray-500 dark:group-hover:border-gray-400"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Document</span>
          </a>
          {/* Native download link: no client-side JavaScript needed */}
          <a
            href={url}
            download={filename}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 hover:border-gray-500 dark:hover:border-gray-400 text-gray-700 dark:text-gray-300 rounded-lg transition-colors duration-200 text-sm font-medium hover:bg-lime-400 dark:hover:text-gray-900"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default DocumentCard;
