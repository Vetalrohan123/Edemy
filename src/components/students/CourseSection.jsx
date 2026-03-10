import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import CourseCard from "./CourseCard";
import { AppContext } from "../../context/AppContext";

const CourseSection = () => {
  const { allCourses, fetchAllCourses } = useContext(AppContext);

  // Fetch courses when component loads
  useEffect(() => {
    fetchAllCourses();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-medium text-gray-800">
        Learn from the best
      </h2>
      <p className="text-lg text-gray-500 mt-3">
        Discover our top-rated courses across various categories. From coding
        and design to business and wellness, our courses are crafted to deliver
        results.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {allCourses.slice(0, 4).map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </div>

      <div className="mt-6">
        <Link
          to="/course-list"
          onClick={() => scrollTo(0, 0)}
          className="inline-block text-gray-500 border border-gray-500/30 px-10 py-3 rounded hover:bg-gray-100"
        >
          Show all courses
        </Link>
      </div>
    </div>
  );
};

export default CourseSection;
