
import { motion } from "framer-motion";
import { Book, Download, Star, ChevronRight } from "lucide-react";

const bookList = [
  { id: 1, title: "Errorless Physics", author: "Universal", rating: "4.8", price: "Free", color: "bg-orange-500" },
  { id: 2, title: "Modern ABC Chemistry", author: "Dr. S.P. Jauhar", rating: "4.9", price: "Premium", color: "bg-blue-500" },
  { id: 3, title: "Cengage Mathematics", author: "G. Tewani", rating: "4.7", price: "Free", color: "bg-purple-500" },
  { id: 4, title: "NCERT Fingertips", author: "MTG Editorial", rating: "4.9", price: "Free", color: "bg-emerald-500" },
];

const BookSection = () => {
  return (
    <section className="relative min-h-screen bg-white py-12 px-6 border-t border-gray-50">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex justify-between items-center mb-8 px-2">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
              Recommended Books
            </h2>
            <p className="text-sm text-gray-500 font-medium">Top picks for your preparation</p>
          </div>
          <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
        </div>

        {/* Books List/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookList.map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="group flex items-center p-4 bg-white border border-gray-100 rounded-2xl hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer"
            >
              {/* Book Cover Placeholder */}
              <div className={`h-24 w-16 ${book.color} rounded-lg flex-shrink-0 flex items-center justify-center text-white shadow-inner`}>
                <Book size={24} />
              </div>

              {/* Book Details */}
              <div className="ml-7 flex-grow">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-black px-5 py-0.5 rounded ${book.price === 'Free' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                    {book.price}
                  </span>
                  <div className="flex items-center text-amber-400 text-[10px] font-bold">
                    <Star size={10} fill="currentColor" /> {book.rating}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1 font-medium italic">By {book.author}</p>
              </div>

              {/* Action Icon */}
              <div className="h-10 w-10 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                <Download size={18} className="text-gray-400 group-hover:text-blue-600" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BookSection;