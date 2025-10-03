import { Cover } from '../ui/accertinity/cover';
import NewsCard from './NewsCard';

const newsData = [
  {
    id: '1',
    imageUrl:
      'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8d373d954728bbf48_Jasper%20Blog.avif',
    category: 'Case Study',
    date: 'AUG 28, 2025',
    title: 'AI-Powered Automation for a Leading E-commerce Platform',
    link: '/work/1',
  },
  {
    id: '2',
    imageUrl:
      'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8e60beed1c70d2fa6_Foundations.avif',
    category: 'Research',
    date: 'AUG 21, 2025',
    title: 'The Impact of AI on Customer Support Services',
    link: '/work/2',
  },
  {
    id: '3',
    imageUrl:
      'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8f99a1440aa062825_Knowledge%20Center.avif',
    category: 'Blog',
    date: 'AUG 19, 2025',
    title: 'Generative UI: The Future of User Interfaces',
    link: '/work/3',
  },
];
const Whatwehavedone = () => {
  return (
    <section id="work" className="w-full max-w-7xl mx-auto py-0 md:py-6">
      <div className="mx-auto max-w-9xl p-4 text-center pb-8">
        <h2 className="text-3xl font-medium font-twk md:text-4xl lg:text-5xl">
          <Cover>Our Work and Insights</Cover>
        </h2>
      </div>
      <div className="mx-auto max-w-9xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((news, index) => (
            <NewsCard key={index} {...news} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Whatwehavedone;
