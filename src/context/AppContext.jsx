import { createContext, useEffect, useState } from "react";
import { dummyCourses } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";

// Create the context
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  // State
  const [allCourses, setAllCourses] = useState([]);
  const [isEducator, setIsEducator] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState([])

  // Fetch all courses (dummy data for now)
  const fetchAllCourses = async () => {
    setAllCourses(dummyCourses);
  };

  // ✅ Calculate average rating of a course
  const calculateRating = (course) => {
    if (!course.courseRatings || course.courseRatings.length === 0) {
      return 0;
    }
    const totalRating = course.courseRatings.reduce(
      (sum, r) => sum + r.rating,
      0
    );
    return (totalRating / course.courseRatings.length).toFixed(1);
  };

  // ✅ Calculate total duration of a chapter
  const calculateChapterTime = (chapter) => {
    let time = 0;
    if (Array.isArray(chapter.chapterContent)) {
      chapter.chapterContent.forEach((lecture) => {
        time += lecture.lectureDuration;
      });
    }
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  // ✅ Calculate total duration of a course
  const calculateCourseDuration = (course) => {
    let time = 0;
    if (Array.isArray(course.courseContent)) {
      course.courseContent.forEach((chapter) => {
        if (Array.isArray(chapter.chapterContent)) {
          chapter.chapterContent.forEach((lecture) => {
            time += lecture.lectureDuration;
          });
        }
      });
    }
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  // ✅ Calculate total number of lectures in a course
  const calculateNoOfLectures = (course) => {
    let totalLectures = 0;
    if (Array.isArray(course.courseContent)) {
      course.courseContent.forEach((chapter) => {
        if (Array.isArray(chapter.chapterContent)) {
          totalLectures += chapter.chapterContent.length;
        }
      });
    }
    return totalLectures;
  };

  // Fetch User Enrooled Courses
  const fetchUserEnrolledCourses = async ()=> {
    setEnrolledCourses(dummyCourses)
  }

  // Fetch dummy data on mount
  useEffect(() => {
    fetchAllCourses()
    fetchUserEnrolledCourses()
  }, []);

  // Context value
  const value = {
    currency,
    allCourses,
    fetchAllCourses,
    calculateRating,
    isEducator,
    setIsEducator,
    navigate,
    calculateNoOfLectures,
    calculateChapterTime,
    calculateCourseDuration,
    enrolledCourses,
    fetchUserEnrolledCourses,
  };

  return <AppContext.Provider value={value}>
  {children}</AppContext.Provider>;
};
