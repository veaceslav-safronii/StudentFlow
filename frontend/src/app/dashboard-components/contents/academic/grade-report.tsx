import { useState, useMemo } from 'react';
import { heroIconsMap, tablerIconMap } from '@/public/icons';
import SectionHeader from 'src/app/global-components/section-header';
import Table from 'src/app/global-components/table/table';
import { Column } from 'src/app/global-components/table/types';
import { Fragment } from 'react';

type GradeCategory = {
  name: string;
  weight: number;
  score: number;
  possibleScore: number;
  weightedScore: number;
};

type Grade = {
  id: string;
  courseCode: string;
  courseName: string;
  semester: string;
  credits: number;
  grade: number; // Changed from string to number (1-10)
  status: "Completed" | "In Progress" | "Upcoming";
  categories?: GradeCategory[];
};

// GPA calculation utilities for 1-10 scale
const calculateGPA = (grades: Grade[]): number => {
  const completedGrades = grades.filter(g => g.status === "Completed");
  if (completedGrades.length === 0) return 0;
  
  const totalPoints = completedGrades.reduce((sum, grade) => 
    sum + grade.grade * grade.credits, 0);
  const totalCredits = completedGrades.reduce((sum, grade) => sum + grade.credits, 0);
  
  return totalPoints / totalCredits;
};

// Grade quality mapping for 1-10 scale
const getGradeQuality = (grade: number): string => {
  if (grade >= 9) return "Excellent";
  if (grade >= 8) return "Very Good";
  if (grade >= 7) return "Good";
  if (grade >= 6) return "Satisfactory";
  if (grade >= 5) return "Sufficient";
  return "Insufficient";
};

// Sample grade data with 1-10 grading system
const gradesData: Grade[] = [
  {
    id: "g1",
    courseCode: "ART101",
    courseName: "Graphic Design Fundamentals",
    semester: "Fall 2023",
    credits: 3,
    grade: 9.2,
    status: "Completed",
    categories: [
      { name: "Midterm Project", weight: 25, score: 90, possibleScore: 100, weightedScore: 22.5 },
      { name: "Final Project", weight: 30, score: 95, possibleScore: 100, weightedScore: 28.5 },
      { name: "Assignments", weight: 30, score: 88, possibleScore: 100, weightedScore: 26.4 },
      { name: "Participation", weight: 15, score: 97, possibleScore: 100, weightedScore: 14.55 }
    ]
  },
  {
    id: "g2",
    courseCode: "ART103",
    courseName: "Digital Illustration",
    semester: "Fall 2023",
    credits: 3,
    grade: 8.9,
    status: "Completed",
    categories: [
      { name: "Portfolio", weight: 40, score: 87, possibleScore: 100, weightedScore: 34.8 },
      { name: "Project 1", weight: 15, score: 92, possibleScore: 100, weightedScore: 13.8 },
      { name: "Project 2", weight: 15, score: 90, possibleScore: 100, weightedScore: 13.5 },
      { name: "Weekly Drawings", weight: 20, score: 91, possibleScore: 100, weightedScore: 18.2 },
      { name: "Critique Participation", weight: 10, score: 88, possibleScore: 100, weightedScore: 8.8 }
    ]
  },
  {
    id: "g3",
    courseCode: "ITD101",
    courseName: "Web Development Basics",
    semester: "Fall 2023",
    credits: 4,
    grade: 8.7,
    status: "Completed",
    categories: [
      { name: "Midterm Exam", weight: 20, score: 84, possibleScore: 100, weightedScore: 16.8 },
      { name: "Final Project", weight: 35, score: 91, possibleScore: 100, weightedScore: 31.85 },
      { name: "Coding Exercises", weight: 25, score: 86, possibleScore: 100, weightedScore: 21.5 },
      { name: "Quizzes", weight: 15, score: 83, possibleScore: 100, weightedScore: 12.45 },
      { name: "Attendance", weight: 5, score: 90, possibleScore: 100, weightedScore: 4.5 }
    ]
  },
  {
    id: "g4",
    courseCode: "ART201",
    courseName: "Design History",
    semester: "Spring 2024",
    credits: 3,
    grade: 9.0,
    status: "Completed",
    categories: [
      { name: "Research Paper", weight: 30, score: 92, possibleScore: 100, weightedScore: 27.6 },
      { name: "Midterm Exam", weight: 20, score: 88, possibleScore: 100, weightedScore: 17.6 },
      { name: "Final Exam", weight: 25, score: 91, possibleScore: 100, weightedScore: 22.75 },
      { name: "Presentations", weight: 15, score: 93, possibleScore: 100, weightedScore: 13.95 },
      { name: "Discussion", weight: 10, score: 87, possibleScore: 100, weightedScore: 8.7 }
    ]
  },
  {
    id: "g5",
    courseCode: "UXD201",
    courseName: "UI/UX Research Methods",
    semester: "Spring 2024",
    credits: 4,
    grade: 8.5,
    status: "Completed",
    categories: [
      { name: "User Research Project", weight: 30, score: 84, possibleScore: 100, weightedScore: 25.2 },
      { name: "Usability Testing", weight: 25, score: 87, possibleScore: 100, weightedScore: 21.75 },
      { name: "Case Studies", weight: 20, score: 83, possibleScore: 100, weightedScore: 16.6 },
      { name: "Midterm", weight: 15, score: 86, possibleScore: 100, weightedScore: 12.9 },
      { name: "Participation", weight: 10, score: 88, possibleScore: 100, weightedScore: 8.8 }
    ]
  },
  {
    id: "g6",
    courseCode: "TYP101",
    courseName: "Typography Basics",
    semester: "Spring 2024",
    credits: 3,
    grade: 9.5,
    status: "Completed",
    categories: [
      { name: "Type Specimen", weight: 25, score: 97, possibleScore: 100, weightedScore: 24.25 },
      { name: "Layout Projects", weight: 35, score: 94, possibleScore: 100, weightedScore: 32.9 },
      { name: "Type Analysis", weight: 20, score: 95, possibleScore: 100, weightedScore: 19 },
      { name: "Quizzes", weight: 10, score: 92, possibleScore: 100, weightedScore: 9.2 },
      { name: "Final Project", weight: 10, score: 96, possibleScore: 100, weightedScore: 9.6 }
    ]
  },
  {
    id: "g7",
    courseCode: "UXD301",
    courseName: "UX/UI Design Principles",
    semester: "Fall 2024",
    credits: 4,
    grade: 8.8,
    status: "In Progress",
    categories: [
      { name: "Design Project 1", weight: 20, score: 91, possibleScore: 100, weightedScore: 18.2 },
      { name: "Wireframes", weight: 15, score: 87, possibleScore: 100, weightedScore: 13.05 },
      { name: "Prototyping", weight: 15, score: 89, possibleScore: 100, weightedScore: 13.35 },
      { name: "User Research", weight: 20, score: 0, possibleScore: 100, weightedScore: 0 },
      { name: "Final Project", weight: 30, score: 0, possibleScore: 100, weightedScore: 0 }
    ]
  },
  {
    id: "g8",
    courseCode: "ART305",
    courseName: "Digital Illustration Advanced",
    semester: "Fall 2024",
    credits: 3,
    grade: 9.1,
    status: "In Progress",
    categories: [
      { name: "Portfolio Work 1", weight: 20, score: 93, possibleScore: 100, weightedScore: 18.6 },
      { name: "Portfolio Work 2", weight: 20, score: 92, possibleScore: 100, weightedScore: 18.4 },
      { name: "Midterm Project", weight: 25, score: 89, possibleScore: 100, weightedScore: 22.25 },
      { name: "Final Project", weight: 30, score: 0, possibleScore: 100, weightedScore: 0 },
      { name: "Participation", weight: 5, score: 95, possibleScore: 100, weightedScore: 4.75 }
    ]
  },
  {
    id: "g9",
    courseCode: "ITD201",
    courseName: "Advanced Web Design",
    semester: "Fall 2024",
    credits: 4,
    grade: 0,
    status: "Upcoming",
    categories: []
  },
];

export default function GradeReport() {
  const AcademicCapIconComponent = heroIconsMap["HiAcademicCap"];
  const [selectedSemester, setSelectedSemester] = useState<string>("all");
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  
  // Get unique semesters from data
  const semesters = useMemo(() => {
    const semestersSet = new Set(gradesData.map(grade => grade.semester));
    return ["all", ...Array.from(semestersSet)];
  }, []);
  
  // Filter grades by selected semester
  const filteredGrades = useMemo(() => {
    if (selectedSemester === "all") return gradesData;
    return gradesData.filter(grade => grade.semester === selectedSemester);
  }, [selectedSemester]);
  
  // Calculate semester GPA and cumulative GPA
  const { currentSemesterGPA, cumulativeGPA } = useMemo(() => {
    const semesterGrades = selectedSemester !== "all" 
      ? gradesData.filter(grade => grade.semester === selectedSemester)
      : gradesData;
      
    return {
      currentSemesterGPA: calculateGPA(semesterGrades),
      cumulativeGPA: calculateGPA(gradesData)
    };
  }, [selectedSemester]);
  
  // Calculate GPA trend by semester
  const gpaTrend = useMemo(() => {
    const trend: {[key: string]: number} = {};
    const uniqueSemesters = Array.from(new Set(gradesData.map(grade => grade.semester)));
    
    uniqueSemesters.forEach(semester => {
      const semesterGrades = gradesData.filter(grade => 
        grade.semester === semester && grade.status === "Completed");
      trend[semester] = calculateGPA(semesterGrades);
    });
    
    return trend;
  }, []);

  const handleRowClick = (courseId: string) => {
    if (expandedCourseId === courseId) {
      setExpandedCourseId(null);
    } else {
      setExpandedCourseId(courseId);
    }
  };

  return (
    <div className="flex flex-col gap-6 mx-8 text-white">
      <SectionHeader
        icon={AcademicCapIconComponent}
        title="Academic Grade Report"
      />
      
      {/* GPA Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#26232C] p-6 rounded-md">
          <h3 className="text-lg font-medium mb-4">Current Term Average</h3>
          <div className="flex items-end gap-4">
            <span className="text-4xl font-bold">
              {selectedSemester !== "all" ? currentSemesterGPA.toFixed(2) : "-"}
            </span>
            <span className="text-sm text-gray-400 mb-1">
              {selectedSemester !== "all" ? selectedSemester : "Select a semester"}
            </span>
          </div>
          <div className="mt-4 h-2 bg-gray-700 rounded-full">
            <div 
              className={`h-2 rounded-full ${
                currentSemesterGPA >= 9.0 ? "bg-green-500" : 
                currentSemesterGPA >= 8.0 ? "bg-blue-500" : 
                currentSemesterGPA >= 7.0 ? "bg-yellow-500" : 
                currentSemesterGPA >= 5.0 ? "bg-orange-500" :
                "bg-red-500"
              }`}
              style={{ width: `${(currentSemesterGPA / 10) * 100}%` }}
            ></div>
          </div>
          <div className="mt-2 text-sm text-gray-400">
            {currentSemesterGPA >= 9.0 ? "Excellent" : 
             currentSemesterGPA >= 8.0 ? "Very Good" : 
             currentSemesterGPA >= 7.0 ? "Good" : 
             currentSemesterGPA >= 5.0 ? "Sufficient" : "Insufficient"}
          </div>
        </div>
        
        <div className="bg-[#26232C] p-6 rounded-md">
          <h3 className="text-lg font-medium mb-4">Cumulative Average</h3>
          <div className="flex items-end gap-4">
            <span className="text-4xl font-bold">{cumulativeGPA.toFixed(2)}</span>
            <span className="text-sm text-gray-400 mb-1">Overall Average</span>
          </div>
          <div className="mt-4 h-2 bg-gray-700 rounded-full">
            <div 
              className={`h-2 rounded-full ${
                cumulativeGPA >= 9.0 ? "bg-green-500" : 
                cumulativeGPA >= 8.0 ? "bg-blue-500" : 
                cumulativeGPA >= 7.0 ? "bg-yellow-500" : 
                cumulativeGPA >= 5.0 ? "bg-orange-500" :
                "bg-red-500"
              }`}
              style={{ width: `${(cumulativeGPA / 10) * 100}%` }}
            ></div>
          </div>
          <div className="mt-2 text-sm text-gray-400">
            {getGradeQuality(cumulativeGPA)}
          </div>
        </div>
      </div>
      
      {/* Grade Trend Visualization */}
      <div className="bg-[#26232C] p-6 rounded-md">
        <h3 className="text-lg font-medium mb-4">Grade Trend</h3>
        <div className="flex items-end justify-between h-40 gap-4">
          {Object.entries(gpaTrend).map(([semester, average], index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div 
                className={`w-12 ${
                  average >= 9.0 ? "bg-green-500" : 
                  average >= 8.0 ? "bg-blue-500" : 
                  average >= 7.0 ? "bg-yellow-500" : 
                  average >= 5.0 ? "bg-orange-500" :
                  "bg-red-500"
                }`}
                style={{ height: `${(average / 10) * 100}%` }}
              ></div>
              <span className="text-xs text-gray-400">{semester}</span>
              <span className="text-sm font-medium">{average.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Grade Table with Expandable Course Details */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium">Course Grades</h3>
          <div className="flex items-center gap-3">
            <span className="text-sm hidden md:block text-gray-400">Click on a course row to see grade details</span>
            <select 
              className="bg-[#26232C] px-4 py-2 rounded-md text-sm border border-gray-700"
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
            >
              {semesters.map((semester, index) => (
                <option key={index} value={semester}>
                  {semester === "all" ? "All Semesters" : semester}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Custom table with expandable rows */}
        <div className="bg-[#26232C] p-6 rounded-md overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="text-left text-sm border-b border-[#35323b]">
                <th className="py-2 px-4">Course Code</th>
                <th className="py-2 px-4">Course Name</th>
                <th className="py-2 px-4">Semester</th>
                <th className="py-2 px-4">Credits</th>
                <th className="py-2 px-4">Grade</th>
                <th className="py-2 px-4">Status</th>
                <th className="py-2 px-4 text-center">Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredGrades.map(grade => (
                <Fragment key={grade.id}>
                  <tr 
                    key={grade.id} 
                    className={`border-b border-[#35323b] hover:bg-[#35323b] cursor-pointer ${
                      expandedCourseId === grade.id ? 'bg-[#35323b]' : ''
                    }`}
                    onClick={() => handleRowClick(grade.id)}
                  >
                    <td className="py-3 px-4">{grade.courseCode}</td>
                    <td className="py-3 px-4">{grade.courseName}</td>
                    <td className="py-3 px-4">{grade.semester}</td>
                    <td className="py-3 px-4">{grade.credits}</td>
                    <td className="py-3 px-4">
                      {grade.status === "Upcoming" ? "-" : (
                        <div className="flex items-center gap-2">
                          <span 
                            className={`font-medium ${
                              grade.grade >= 9.0 ? 'text-green-500' : 
                              grade.grade >= 8.0 ? 'text-blue-400' : 
                              grade.grade >= 7.0 ? 'text-yellow-400' : 
                              grade.grade >= 5.0 ? 'text-orange-400' : 
                              'text-red-500'
                            }`}
                          >
                            {grade.grade > 0 ? grade.grade.toFixed(1) : "In Progress"}
                          </span>
                          {grade.grade > 0 && (
                            <span className="text-xs text-gray-400">
                              ({getGradeQuality(grade.grade)})
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-xs font-medium py-1 px-3 rounded-md inline-block text-center
                        ${grade.status === "Completed" ? "bg-green-600 text-white" : 
                          grade.status === "In Progress" ? "bg-blue-600 text-white" :
                          "bg-gray-600 text-white"}`}
                      >
                        {grade.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {grade.categories && grade.categories.length > 0 && (
                        <button className="text-gray-400 hover:text-white">
                          {expandedCourseId === grade.id ? (
                            <heroIconsMap.HiChevronUp className="w-5 h-5 inline" />
                          ) : (
                            <heroIconsMap.HiChevronDown className="w-5 h-5 inline" />
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                  
                  {/* Expanded grade detail section */}
                  {expandedCourseId === grade.id && grade.categories && grade.categories.length > 0 && (
                    <tr>
                      <td colSpan={7} className="bg-[#322F39] p-0">
                        <div className="p-4">
                          <div className="flex items-center mb-3">
                            <heroIconsMap.HiClipboardDocument className="w-5 h-5 text-gray-400 mr-2" />
                            <h4 className="text-md font-medium">Grade Breakdown for {grade.courseCode}</h4>
                          </div>
                          
                          <table className="min-w-full border-collapse mb-4">
                            <thead>
                              <tr className="text-left text-sm bg-[#26232C]">
                                <th className="py-2 px-3 rounded-tl-md">Category</th>
                                <th className="py-2 px-3 text-center">Weight</th>
                                <th className="py-2 px-3 text-center">Your Score</th>
                                <th className="py-2 px-3 text-center">Possible</th>
                                <th className="py-2 px-3 text-center rounded-tr-md">Weighted Points</th>
                              </tr>
                            </thead>
                            <tbody>
                              {grade.categories.map((category, idx) => (
                                <tr key={idx} className={`text-sm ${idx % 2 === 0 ? 'bg-[#35323b]' : ''}`}>
                                  <td className="py-2 px-3">{category.name}</td>
                                  <td className="py-2 px-3 text-center">{category.weight}%</td>
                                  <td className="py-2 px-3 text-center">
                                    {category.score === 0 && grade.status === "In Progress" ? 
                                      <span className="text-gray-500">Pending</span> : 
                                      category.score}
                                  </td>
                                  <td className="py-2 px-3 text-center">{category.possibleScore}</td>
                                  <td className="py-2 px-3 text-center">
                                    {category.weightedScore === 0 && grade.status === "In Progress" ? 
                                      <span className="text-gray-500">--</span> : 
                                      <span>{category.weightedScore.toFixed(1)}</span>
                                    }
                                  </td>
                                </tr>
                              ))}
                              <tr className="font-medium bg-[#26232C]">
                                <td className="py-2 px-3 rounded-bl-md">Total</td>
                                <td className="py-2 px-3 text-center">
                                  {grade.categories.reduce((sum, cat) => sum + cat.weight, 0)}%
                                </td>
                                <td className="py-2 px-3"></td>
                                <td className="py-2 px-3"></td>
                                <td className="py-2 px-3 text-center rounded-br-md">
                                  {grade.status === "In Progress" ? 
                                    <span className="text-blue-400">In Progress</span> : 
                                    <span className={`font-medium ${
                                      grade.grade >= 9.0 ? 'text-green-500' : 
                                      grade.grade >= 8.0 ? 'text-blue-400' : 
                                      grade.grade >= 7.0 ? 'text-yellow-400' : 
                                      grade.grade >= 5.0 ? 'text-orange-400' : 
                                      'text-red-500'
                                    }`}>
                                      {grade.grade.toFixed(1)} / 10
                                    </span>
                                  }
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          
                          {/* Grade Distribution Visual */}
                          <div>
                            <h5 className="text-sm font-medium mb-2">Grade Distribution by Category</h5>
                            <div className="flex items-center mb-1">
                              <div className="flex-grow h-6 bg-[#26232C] rounded-md overflow-hidden flex">
                                {grade.categories.map((category, idx) => (
                                  <div
                                    key={idx}
                                    className={`h-full ${
                                      idx % 5 === 0 ? 'bg-blue-600' :
                                      idx % 5 === 1 ? 'bg-purple-600' :
                                      idx % 5 === 2 ? 'bg-green-600' :
                                      idx % 5 === 3 ? 'bg-yellow-600' :
                                      'bg-red-600'
                                    }`}
                                    style={{ width: `${category.weight}%` }}
                                    title={`${category.name}: ${category.weight}%`}
                                  ></div>
                                ))}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-4 mt-2">
                              {grade.categories.map((category, idx) => (
                                <div key={idx} className="flex items-center text-xs text-gray-400">
                                  <div className={`w-3 h-3 rounded-full mr-1.5 ${
                                    idx % 5 === 0 ? 'bg-blue-600' :
                                    idx % 5 === 1 ? 'bg-purple-600' :
                                    idx % 5 === 2 ? 'bg-green-600' :
                                    idx % 5 === 3 ? 'bg-yellow-600' :
                                    'bg-red-600'
                                  }`}></div>
                                  {category.name} ({category.weight}%)
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Score Chart */}
                          {grade.status === "Completed" && (
                            <div className="mt-4">
                              <h5 className="text-sm font-medium mb-2">Your Performance by Category</h5>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {grade.categories.map((category, idx) => (
                                  <div key={idx} className="bg-[#26232C] p-3 rounded-md">
                                    <div className="flex justify-between items-center mb-1">
                                      <span className="text-sm">{category.name}</span>
                                      <span className="text-sm font-medium">
                                        {category.score}/{category.possibleScore}
                                      </span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                                      <div 
                                        className={`h-2.5 rounded-full ${
                                          (category.score / category.possibleScore) >= 0.9 ? 'bg-green-500' :
                                          (category.score / category.possibleScore) >= 0.8 ? 'bg-blue-500' :
                                          (category.score / category.possibleScore) >= 0.7 ? 'bg-yellow-500' :
                                          (category.score / category.possibleScore) >= 0.5 ? 'bg-orange-500' :
                                          'bg-red-500'
                                        }`}
                                        style={{ width: `${(category.score / category.possibleScore) * 100}%` }}
                                      ></div>
                                    </div>
                                    <div className="flex justify-between items-center mt-1 text-xs text-gray-400">
                                      <span>Weight: {category.weight}%</span>
                                      <span>Weighted: {category.weightedScore.toFixed(1)} pts</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Grade Distribution */}
      <div className="bg-[#26232C] p-6 rounded-md">
        <h3 className="text-lg font-medium mb-4">Grade Distribution</h3>
        <div className="grid grid-cols-5 gap-2 mb-2">
          {[
            { range: '9-10', label: 'Excellent', color: 'bg-green-500' },
            { range: '8-8.9', label: 'Very Good', color: 'bg-blue-500' },
            { range: '7-7.9', label: 'Good', color: 'bg-yellow-500' },
            { range: '6-6.9', label: 'Satisfactory', color: 'bg-orange-500' },
            { range: '5-5.9', label: 'Sufficient', color: 'bg-orange-600' },
            { range: '1-4.9', label: 'Insufficient', color: 'bg-red-500' }
          ].slice(0, 5).map((gradeRange, index) => {
            const count = gradesData.filter(g => {
              if (g.status !== "Completed") return false;
              const grade = g.grade;
              switch(index) {
                case 0: return grade >= 9.0;
                case 1: return grade >= 8.0 && grade < 9.0;
                case 2: return grade >= 7.0 && grade < 8.0;
                case 3: return grade >= 6.0 && grade < 7.0;
                case 4: return grade >= 5.0 && grade < 6.0;
                default: return grade < 5.0;
              }
            }).length;
            
            const completedCourses = gradesData.filter(g => g.status === "Completed").length;
            const percentage = completedCourses > 0 ? (count / completedCourses) * 100 : 0;
            
            return (
              <div key={index} className="flex flex-col items-center">
                <div className="h-40 w-full bg-gray-800 relative">
                  <div 
                    className={`absolute bottom-0 left-0 right-0 ${gradeRange.color}`}
                    style={{ height: `${percentage}%` }}
                  ></div>
                </div>
                <span className="mt-2 font-medium text-sm">{gradeRange.range}</span>
                <span className="text-xs text-gray-400">{gradeRange.label}</span>
                <span className="text-xs text-gray-400">{count} courses</span>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Academic Standing */}
      <div className="bg-[#26232C] p-6 rounded-md">
        <h3 className="text-lg font-medium mb-4">Academic Standing</h3>
        <div className="flex items-center gap-4">
          <div 
            className={`text-lg font-medium py-2 px-4 rounded-md ${
              cumulativeGPA >= 9.0 ? "bg-green-600" : 
              cumulativeGPA >= 8.0 ? "bg-blue-600" : 
              cumulativeGPA >= 7.0 ? "bg-yellow-600" :
              cumulativeGPA >= 5.0 ? "bg-orange-600" :
              "bg-red-600"
            }`}
          >
            {cumulativeGPA >= 9.0 ? "Outstanding Performance" : 
             cumulativeGPA >= 8.0 ? "Excellent Standing" : 
             cumulativeGPA >= 7.0 ? "Good Standing" :
             cumulativeGPA >= 5.0 ? "Academic Warning" :
             "Academic Probation"}
          </div>
          <div className="text-sm text-gray-400">
            {cumulativeGPA >= 9.0 ? "Exceptional academic achievement" : 
             cumulativeGPA >= 8.0 ? "Very good academic performance" : 
             cumulativeGPA >= 7.0 ? "Satisfactory academic progress" :
             cumulativeGPA >= 5.0 ? "Improvement needed to maintain good standing" :
             "Critical academic situation - please consult your advisor"}
          </div>
        </div>
      </div>
      
      {/* Legend and Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#26232C] p-6 rounded-md">
          <h3 className="text-lg font-medium mb-4">Grading Scale (1-10)</h3>
          <div className="grid grid-cols-1 gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-green-500 font-medium">9.0 - 10.0</span>
              <span className="text-gray-300">Excellent</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-400 font-medium">8.0 - 8.9</span>
              <span className="text-gray-300">Very Good</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-medium">7.0 - 7.9</span>
              <span className="text-gray-300">Good</span>
            </div>
            <div className="flex justify-between">
              <span className="text-orange-400 font-medium">6.0 - 6.9</span>
              <span className="text-gray-300">Satisfactory</span>
            </div>
            <div className="flex justify-between">
              <span className="text-orange-600 font-medium">5.0 - 5.9</span>
              <span className="text-gray-300">Sufficient</span>
            </div>
            <div className="flex justify-between">
              <span className="text-red-500 font-medium">1.0 - 4.9</span>
              <span className="text-gray-300">Insufficient</span>
            </div>
          </div>
        </div>
        
        <div className="bg-[#26232C] p-6 rounded-md">
          <h3 className="text-lg font-medium mb-4">Academic Information</h3>
          <div className="text-sm text-gray-400">
            <p className="mb-2">• Minimum grade to pass: 5.0</p>
            <p className="mb-2">• Outstanding performance: 9.0 or higher</p>
            <p className="mb-2">• Credits completed: {gradesData.filter(g => g.status === "Completed").reduce((sum, g) => sum + g.credits, 0)}</p>
            <p className="mb-2">• Credits in progress: {gradesData.filter(g => g.status === "In Progress").reduce((sum, g) => sum + g.credits, 0)}</p>
            <p>• Current average: {cumulativeGPA.toFixed(2)} / 10.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}