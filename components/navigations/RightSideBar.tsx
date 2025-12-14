import { ArrowBigRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const RightSideBar = () => {
  const topQuestions = [
    { id: 1, title: "How to implement authentication in Next.js?" },
    { id: 2, title: "What is the best way to manage state in React?" },
    { id: 3, title: "How to optimize performance in a Next.js application?" },
    { id: 4, title: "What are the new features in React 18?" },
    { id: 5, title: "How to deploy a Next.js app on Vercel?" },
  ];
  const PopularTags = [
    { id: 1, title: "JavaScript", value: 25 },
    { id: 2, title: "React", value: 20 },
    { id: 3, title: "Next.js", value: 15 },
    { id: 4, title: "TypeScript", value: 10 },
    { id: 5, title: "CSS", value: 5 },
  ];
  return (
    <section className="custom-scrollbar hidden min-h-screen w-80 bg-[#0F172B] px-5 pt-5 lg:block">
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-white">Top Questions</h3>
        <ul className="flex flex-col gap-4">
          {topQuestions.map((question) => (
            <li
              key={question.id}
              className="flex cursor-pointer items-center justify-between gap-10 text-sm text-white"
            >
              <Link href="#">
                <p className="p-3 hover:text-blue-500">
                  {question.title}
                  <ArrowBigRightIcon className="ml-2 inline-block h-4 w-4" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className=" mt-5 flex flex-col gap-4">
        <h3 className="text-xl font-bold text-white">Popular Tags</h3>
        <ul className=" flex flex-col gap-4">
          {PopularTags.map((tag) => (
            <li
              key={tag.id}
              className="flex cursor-pointer items-center gap-10 text-sm text-white"
            >
              <div className="flex min-w-full items-center justify-between">
                <span className="rounded-lg bg-[#293146] px-4 py-2 text-xs text-gray-100">
                  <Link href="#">{tag.title} </Link>
                </span>
                <span className="text-xs text-gray-400">({tag.value})</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RightSideBar;
