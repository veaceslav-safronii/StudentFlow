import { useState, useMemo } from 'react';
import { heroIconsMap } from '@/public/icons';

// Types
type Student = {
  id: string;
  name: string;
  email: string;
  studentId: string;
};

type GradeCategory = {
  id: string;
  name: string;
  weight: number;
  type: 'exam' | 'assignment' | 'project' | 'participation' | 'quiz';
  maxScore: number;
  dueDate?: string;
};

type StudentGrade = {
  studentId: string;
  categoryId: string;
  score: number | null;
  submittedAt?: string;
  lateSubmission: boolean;
  comments?: string;
};

type Course = {
  id: string;
  code: string;
  name: string;
  semester: string;
  credits: number;
};

export default function GradeManagement() {
  // Mock data
  const courses: Course[] = [
    {
      id: 'c1',
      code: 'CS301',
      name: 'Advanced Programming',
      semester: 'Fall 2024',
      credits: 4
    },
    {
      id: 'c2',
      code: 'CS201',
      name: 'Data Structures',
      semester: 'Fall 2024',
      credits: 3
    },
    {
      id: 'c3',
      code: 'CS101',
      name: 'Programming Fundamentals',
      semester: 'Fall 2024',
      credits: 3
    }
  ];

  const students: Student[] = [
    {
      id: 's1',
      name: 'Alice Johnson',
      email: 'alice.johnson_student@studentflow.com',
      studentId: 'ST2023001'
    },
    {
      id: 's2',
      name: 'Bob Smith',
      email: 'bob.smith_student@studentflow.com',
      studentId: 'ST2023002'
    },
    {
      id: 's3',
      name: 'Charlie Brown',
      email: 'charlie.brown_student@studentflow.com',
      studentId: 'ST2023003'
    },
    {
      id: 's4',
      name: 'Diana Wilson',
      email: 'diana.wilson_student@studentflow.com',
      studentId: 'ST2023004'
    },
    {
      id: 's5',
      name: 'Eva Davis',
      email: 'eva.davis_student@studentflow.com',
      studentId: 'ST2023005'
    },
    {
      id: 's6',
      name: 'Frank Miller',
      email: 'frank.miller_student@studentflow.com',
      studentId: 'ST2023006'
    }
  ];

  const gradeCategories: GradeCategory[] = [
    {
      id: 'gc1',
      name: 'Midterm Exam',
      weight: 25,
      type: 'exam',
      maxScore: 100,
      dueDate: '2024-11-15'
    },
    {
      id: 'gc2',
      name: 'Final Exam',
      weight: 30,
      type: 'exam',
      maxScore: 100,
      dueDate: '2024-12-20'
    },
    {
      id: 'gc3',
      name: 'Programming Assignments',
      weight: 25,
      type: 'assignment',
      maxScore: 100
    },
    {
      id: 'gc4',
      name: 'Class Participation',
      weight: 10,
      type: 'participation',
      maxScore: 100
    },
    {
      id: 'gc5',
      name: 'Final Project',
      weight: 10,
      type: 'project',
      maxScore: 100,
      dueDate: '2024-12-18'
    }
  ];

  const [studentGrades, setStudentGrades] = useState<StudentGrade[]>([
    // Sample grades
    { studentId: 's1', categoryId: 'gc1', score: 85, submittedAt: '2024-11-15', lateSubmission: false },
    { studentId: 's1', categoryId: 'gc3', score: 92, submittedAt: '2024-11-10', lateSubmission: false },
    { studentId: 's1', categoryId: 'gc4', score: 95, submittedAt: '2024-11-01', lateSubmission: false },
    { studentId: 's2', categoryId: 'gc1', score: 78, submittedAt: '2024-11-15', lateSubmission: false },
    { studentId: 's2', categoryId: 'gc3', score: 88, submittedAt: '2024-11-12', lateSubmission: true },
    { studentId: 's2', categoryId: 'gc4', score: 87, submittedAt: '2024-11-01', lateSubmission: false },
    { studentId: 's3', categoryId: 'gc1', score: 91, submittedAt: '2024-11-15', lateSubmission: false },
    { studentId: 's3', categoryId: 'gc3', score: 85, submittedAt: '2024-11-08', lateSubmission: false },
    { studentId: 's4', categoryId: 'gc1', score: 73, submittedAt: '2024-11-15', lateSubmission: false },
    { studentId: 's4', categoryId: 'gc3', score: 79, submittedAt: '2024-11-14', lateSubmission: true },
    { studentId: 's5', categoryId: 'gc1', score: 89, submittedAt: '2024-11-15', lateSubmission: false },
    { studentId: 's6', categoryId: 'gc1', score: 82, submittedAt: '2024-11-15', lateSubmission: false }
  ]);

  // State
  const [selectedCourse, setSelectedCourse] = useState<string>(courses[0].id);
  const [selectedView, setSelectedView] = useState<'gradebook' | 'categories' | 'statistics'>('gradebook');
  const [editingGrade, setEditingGrade] = useState<{ studentId: string; categoryId: string } | null>(null);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategory, setNewCategory] = useState<Partial<GradeCategory>>({
    name: '',
    weight: 0,
    type: 'assignment',
    maxScore: 100
  });

  // Calculate student's total grade
  const calculateStudentGrade = (studentId: string): number => {
    const studentScores = studentGrades.filter(g => g.studentId === studentId);
    let totalWeightedScore = 0;
    let totalWeight = 0;

    gradeCategories.forEach(category => {
      const grade = studentScores.find(g => g.categoryId === category.id);
      if (grade && grade.score !== null) {
        const normalizedScore = (grade.score / category.maxScore) * 10; // Convert to 1-10 scale
        totalWeightedScore += normalizedScore * (category.weight / 100);
        totalWeight += category.weight / 100;
      }
    });

    return totalWeight > 0 ? totalWeightedScore / totalWeight : 0;
  };

  // Calculate class statistics
  const classStatistics = useMemo(() => {
    const grades = students.map(student => calculateStudentGrade(student.id)).filter(grade => grade > 0);
    
    if (grades.length === 0) return { average: 0, highest: 0, lowest: 0, passing: 0 };

    const average = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
    const highest = Math.max(...grades);
    const lowest = Math.min(...grades);
    const passing = grades.filter(grade => grade >= 5.0).length;

    return { average, highest, lowest, passing };
  }, [studentGrades]);

  // Get grade for specific student and category
  const getGrade = (studentId: string, categoryId: string): StudentGrade | null => {
    return studentGrades.find(g => g.studentId === studentId && g.categoryId === categoryId) || null;
  };

  // Update grade
  const updateGrade = (studentId: string, categoryId: string, score: number, comments?: string) => {
    setStudentGrades(prev => {
      const existingIndex = prev.findIndex(g => g.studentId === studentId && g.categoryId === categoryId);
      const newGrade: StudentGrade = {
        studentId,
        categoryId,
        score,
        submittedAt: new Date().toISOString(),
        lateSubmission: false,
        comments
      };

      if (existingIndex >= 0) {
        const newGrades = [...prev];
        newGrades[existingIndex] = { ...prev[existingIndex], ...newGrade };
        return newGrades;
      } else {
        return [...prev, newGrade];
      }
    });
  };

  // Add new category
  const addCategory = () => {
    if (newCategory.name && newCategory.weight && newCategory.maxScore) {
      const category: GradeCategory = {
        id: `gc${Date.now()}`,
        name: newCategory.name,
        weight: newCategory.weight,
        type: newCategory.type || 'assignment',
        maxScore: newCategory.maxScore
      };
      
      gradeCategories.push(category);
      setNewCategory({ name: '', weight: 0, type: 'assignment', maxScore: 100 });
      setShowAddCategory(false);
    }
  };

  // Get grade color
  const getGradeColor = (score: number, maxScore: number): string => {
    const percentage = (score / maxScore) * 10;
    if (percentage >= 9) return 'text-green-500';
    if (percentage >= 8) return 'text-blue-400';
    if (percentage >= 7) return 'text-yellow-400';
    if (percentage >= 5) return 'text-orange-400';
    return 'text-red-500';
  };

  // Grade input component
  const GradeInput = ({ studentId, categoryId, currentGrade }: { 
    studentId: string; 
    categoryId: string; 
    currentGrade: StudentGrade | null;
  }) => {
    const [value, setValue] = useState(currentGrade?.score?.toString() || '');
    const [comments, setComments] = useState(currentGrade?.comments || '');
    const category = gradeCategories.find(c => c.id === categoryId);

    const handleSave = () => {
      const score = parseFloat(value);
      if (!isNaN(score) && score >= 0 && score <= (category?.maxScore || 100)) {
        updateGrade(studentId, categoryId, score, comments);
        setEditingGrade(null);
      }
    };

    const handleCancel = () => {
      setValue(currentGrade?.score?.toString() || '');
      setComments(currentGrade?.comments || '');
      setEditingGrade(null);
    };

    if (editingGrade?.studentId === studentId && editingGrade?.categoryId === categoryId) {
      return (
        <div className="space-y-2">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-20 px-2 py-1 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none text-sm"
            min="0"
            max={category?.maxScore}
            step="0.1"
            autoFocus
          />
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Comments (optional)"
            className="w-full px-2 py-1 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none text-xs"
            rows={2}
          />
          <div className="flex space-x-1">
            <button
              onClick={handleSave}
              className="px-2 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-xs"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-2 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-xs"
            >
              Cancel
            </button>
          </div>
        </div>
      );
    }

    return (
      <div 
        className="cursor-pointer hover:bg-[#35323b] p-1 rounded"
        onClick={() => setEditingGrade({ studentId, categoryId })}
      >
        {currentGrade?.score !== null && currentGrade?.score !== undefined ? (
          <div className="text-center">
            <div className={`font-medium ${getGradeColor(currentGrade.score, category?.maxScore || 100)}`}>
              {currentGrade.score}
            </div>
            {currentGrade.lateSubmission && (
              <div className="text-xs text-orange-400">Late</div>
            )}
            {currentGrade.comments && (
              <heroIconsMap.HiChatBubbleLeftRight className="w-3 h-3 text-gray-400 mx-auto mt-1" />
            )}
          </div>
        ) : (
          <div className="text-center text-gray-500 text-sm">-</div>
        )}
      </div>
    );
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-white flex items-center">
          <heroIconsMap.HiClipboardDocument className="w-7 h-7 mr-3 text-[#9C6FE4]" />
          Grade Management
        </h1>
        <p className="text-gray-400">Manage grades for your courses</p>
      </div>

      {/* Course Selection and Navigation */}
      <div className="mb-6 bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Course</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
              >
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.code} - {course.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex space-x-2">
            {['gradebook', 'categories', 'statistics'].map(view => (
              <button
                key={view}
                onClick={() => setSelectedView(view as any)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedView === view
                    ? 'bg-gradient-to-r from-[#9C6FE4] to-[#8959df] text-white'
                    : 'bg-[#35323b] text-gray-300 hover:text-white hover:bg-[#423d4a]'
                }`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gradebook View */}
      {selectedView === 'gradebook' && (
        <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b border-[#35323b]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-white">Student Gradebook</h2>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md text-sm flex items-center">
                  <heroIconsMap.HiArrowDownTray className="w-4 h-4 mr-1" />
                  Export
                </button>
                <button className="px-3 py-1 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md text-sm flex items-center">
                  <heroIconsMap.HiPlus className="w-4 h-4 mr-1" />
                  Import Grades
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-[#35323b]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Student</th>
                  {gradeCategories.map(category => (
                    <th key={category.id} className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase">
                      <div>
                        <div>{category.name}</div>
                        <div className="text-xs text-gray-500">({category.weight}%)</div>
                      </div>
                    </th>
                  ))}
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase">Final Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#35323b]">
                {students.map(student => {
                  const finalGrade = calculateStudentGrade(student.id);
                  return (
                    <tr key={student.id} className="hover:bg-[#35323b]/40">
                      <td className="px-4 py-3">
                        <div>
                          <div className="text-sm font-medium text-white">{student.name}</div>
                          <div className="text-xs text-gray-400">{student.studentId}</div>
                        </div>
                      </td>
                      {gradeCategories.map(category => (
                        <td key={category.id} className="px-4 py-3 text-center">
                          <GradeInput
                            studentId={student.id}
                            categoryId={category.id}
                            currentGrade={getGrade(student.id, category.id)}
                          />
                        </td>
                      ))}
                      <td className="px-4 py-3 text-center">
                        {finalGrade > 0 ? (
                          <div className={`text-lg font-bold ${getGradeColor(finalGrade, 10)}`}>
                            {finalGrade.toFixed(1)}
                          </div>
                        ) : (
                          <div className="text-gray-500">-</div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Categories View */}
      {selectedView === 'categories' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white">Grade Categories</h2>
            <button
              onClick={() => setShowAddCategory(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center"
            >
              <heroIconsMap.HiPlus className="w-4 h-4 mr-2" />
              Add Category
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gradeCategories.map(category => (
              <div key={category.id} className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-4 rounded-lg shadow-md">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-white">{category.name}</h3>
                    <p className="text-sm text-gray-400 capitalize">{category.type}</p>
                  </div>
                  <span className="bg-[#9C6FE4] text-white text-xs px-2 py-1 rounded-full">
                    {category.weight}%
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Max Score:</span>
                    <span className="text-white">{category.maxScore}</span>
                  </div>
                  {category.dueDate && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Due Date:</span>
                      <span className="text-white">{new Date(category.dueDate).toLocaleDateString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-400">Submissions:</span>
                    <span className="text-white">
                      {studentGrades.filter(g => g.categoryId === category.id && g.score !== null).length}/{students.length}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 px-3 py-1 bg-[#35323b] hover:bg-[#423d4a] text-white rounded text-sm">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm">
                    <heroIconsMap.HiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Category Modal */}
          {showAddCategory && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-lg w-full max-w-md">
                <h3 className="text-lg font-medium text-white mb-4">Add New Category</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                    <input
                      type="text"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Weight (%)</label>
                      <input
                        type="number"
                        value={newCategory.weight}
                        onChange={(e) => setNewCategory(prev => ({ ...prev, weight: parseInt(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Max Score</label>
                      <input
                        type="number"
                        value={newCategory.maxScore}
                        onChange={(e) => setNewCategory(prev => ({ ...prev, maxScore: parseInt(e.target.value) || 100 }))}
                        className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                    <select
                      value={newCategory.type}
                      onChange={(e) => setNewCategory(prev => ({ ...prev, type: e.target.value as any }))}
                      className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded focus:border-[#9C6FE4] focus:outline-none"
                    >
                      <option value="assignment">Assignment</option>
                      <option value="exam">Exam</option>
                      <option value="project">Project</option>
                      <option value="quiz">Quiz</option>
                      <option value="participation">Participation</option>
                    </select>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={() => setShowAddCategory(false)}
                    className="flex-1 px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addCategory}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded"
                  >
                    Add Category
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Statistics View */}
      {selectedView === 'statistics' && (
        <div className="space-y-6">
          {/* Class Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{classStatistics.average.toFixed(1)}</div>
                  <div className="text-xs text-gray-300">Class Average</div>
                </div>
                <div className="bg-[#9C6FE4]/20 p-2.5 rounded-full">
                  <heroIconsMap.HiChartBar className="w-6 h-6 text-[#9C6FE4]" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{classStatistics.highest.toFixed(1)}</div>
                  <div className="text-xs text-gray-300">Highest Grade</div>
                </div>
                <div className="bg-green-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiArrowTrendingUp className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{classStatistics.lowest.toFixed(1)}</div>
                  <div className="text-xs text-gray-300">Lowest Grade</div>
                </div>
                <div className="bg-red-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiArrowTrendingDown className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#3a3245] to-[#26232C] p-4 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="text-2xl font-bold">{classStatistics.passing}</div>
                  <div className="text-xs text-gray-300">Students Passing</div>
                </div>
                <div className="bg-blue-500/20 p-2.5 rounded-full">
                  <heroIconsMap.HiUserGroup className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Grade Distribution */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-medium text-white mb-4">Grade Distribution</h3>
            <div className="grid grid-cols-5 gap-4">
              {[
                { range: '9-10', label: 'Excellent', color: 'bg-green-500' },
                { range: '8-8.9', label: 'Very Good', color: 'bg-blue-500' },
                { range: '7-7.9', label: 'Good', color: 'bg-yellow-500' },
                { range: '6-6.9', label: 'Satisfactory', color: 'bg-orange-500' },
                { range: '5-5.9', label: 'Sufficient', color: 'bg-orange-600' }
              ].map((gradeRange, index) => {
                const count = students.filter(student => {
                  const grade = calculateStudentGrade(student.id);
                  if (grade === 0) return false;
                  switch(index) {
                    case 0: return grade >= 9.0;
                    case 1: return grade >= 8.0 && grade < 9.0;
                    case 2: return grade >= 7.0 && grade < 8.0;
                    case 3: return grade >= 6.0 && grade < 7.0;
                    case 4: return grade >= 5.0 && grade < 6.0;
                    default: return false;
                  }
                }).length;

                const totalStudents = students.filter(s => calculateStudentGrade(s.id) > 0).length;
                const percentage = totalStudents > 0 ? (count / totalStudents) * 100 : 0;

                return (
                  <div key={index} className="text-center">
                    <div className="h-32 bg-gray-700 rounded-md relative mb-2">
                      <div 
                        className={`absolute bottom-0 left-0 right-0 ${gradeRange.color} rounded-md`}
                        style={{ height: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-sm font-medium text-white">{gradeRange.range}</div>
                    <div className="text-xs text-gray-400">{gradeRange.label}</div>
                    <div className="text-xs text-gray-400">{count} students</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Category Performance */}
          <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-medium text-white mb-4">Performance by Category</h3>
            <div className="space-y-4">
              {gradeCategories.map(category => {
                const categoryGrades = studentGrades.filter(g => g.categoryId === category.id && g.score !== null);
                const average = categoryGrades.length > 0 
                  ? categoryGrades.reduce((sum, g) => sum + (g.score || 0), 0) / categoryGrades.length 
                  : 0;
                const normalizedAverage = (average / category.maxScore) * 10;

                return (
                  <div key={category.id} className="flex items-center justify-between p-3 bg-[#35323b] rounded-md">
                    <div>
                      <div className="font-medium text-white">{category.name}</div>
                      <div className="text-sm text-gray-400">{categoryGrades.length}/{students.length} submissions</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${getGradeColor(normalizedAverage, 10)}`}>
                        {normalizedAverage.toFixed(1)}
                      </div>
                      <div className="text-sm text-gray-400">avg</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}