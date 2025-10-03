import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface NewsCardProps {
  imageUrl: string;
  category: string;
  date: string;
  title: string;
  link: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ imageUrl, category, date, title, link }) => {
  return (
    <Link
      href={link}
      className="group/calloutCard relative flex h-full w-full max-w-[617px] flex-col overflow-hidden rounded-lg lg:rounded-xl"
    >
      <div className="flex w-full flex-1 flex-col justify-between rounded-t-lg p-4 lg:rounded-t-xl text-volcanic-900 bg-gray-100">
        <div>
          <Image
            alt="Image for Context"
            loading="lazy"
            width="670"
            height="208"
            decoding="async"
            data-nimg="1"
            className="mb-5 w-full rounded object-cover h-[138px] sm:h-[168px]"
            src={imageUrl}
            style={{ color: 'transparent' }}
          />
          <p className="text-xs uppercase mb-5">
            {category} - {date}
          </p>
          <h3 className="text-lg font-medium font-twk mb-2">{title}</h3>
        </div>
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 670 111"
        preserveAspectRatio="none"
        className="-mr-[1px] -mt-[1px] w-full"
      >
        <path
          className="w-full transition-all duration-300 ease-in-out"
          fill="#f5f5f5"
          d="M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z"
        ></path>
      </svg>
      <div className="absolute bottom-3 flex w-full items-center justify-between px-4 md:bottom-4">
        <p className="text-base relative nav-underline group-hover/calloutCard:after:w-full">
          Read more
        </p>
        <svg
          className="h-6 w-6 transform transition-transform duration-300 group-hover/calloutCard:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </div>
    </Link>
  );
};

export default NewsCard;
