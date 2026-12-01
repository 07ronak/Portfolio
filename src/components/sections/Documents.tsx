import type { DocumentItem } from "../../data/documents";
import DocumentCard from "../ui/DocumentCard";
import SectionHeading from "../ui/SectionHeading";

const Documents = ({ documents }: { documents: DocumentItem[] }) => (
  <div className="pr-1 pl-1 mb-24">
    <SectionHeading title="My Documents" />

    <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
      Here are some comprehensive documents I've created to share my knowledge
      and insights. Feel free to explore and learn from them! 📖
    </p>

    {/* Documents Grid */}
    <div className="grid md:grid-cols-2 gap-6 mt-10">
      {documents.map((document) => (
        <DocumentCard key={document.filename} document={document} />
      ))}
    </div>

    {/* Additional Info */}
    <div className="mt-10 p-4 bg-gradient-to-r  from-gray-200 to-gray-200 dark:from-gray-800 dark:to-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-medium">Note:</span> These documents are
            continuously updated based on new learnings and industry best
            practices.
          </p>
        </div>
      </div>
    </div>

    {/* Closing divider */}
    <div className="flex items-center justify-center mt-8 w-full">
      <hr className="flex-grow border-gray-300 dark:border-gray-700" />
    </div>
  </div>
);

export default Documents;
