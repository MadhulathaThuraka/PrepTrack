
import Auth from './Auth';
import { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import './App.css';

const API = 'http://localhost:8080/api';

// ================= INTERFACES =================

interface DsaProblem {
  id: number;
  title: string;
  topic: string;
  difficulty: string;
  solved: boolean;
}

interface AptitudeTest {
  id: number;
  testName: string;
  score: number;
  testDate: string;
}

interface StudyGoal {
  id: number;
  goalTitle: string;
  targetDate: string;
  completed: boolean;
}

interface Company {
  id: number;
  companyName: string;
  role: string;
  applicationStatus: string;
  eligibilityCriteria: string;
}
interface Interview {
  id: number;
  companyName: string;
  roundName: string;
  interviewDate: string;
  questionsAsked: string;
  result: string;
}
// ================= APP =================

function App() {
const [loggedInUser, setLoggedInUser] = useState<{
  id: number;
  name: string;
  email: string;
  token: string;
} | null>(() => {
  const savedUser = sessionStorage.getItem('loggedInUser');

  try {
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    sessionStorage.removeItem('loggedInUser');
    return null;
  }
});
const handleLogin = (user: {
  id: number;
  name: string;
  email: string;
  token: string;
}) => {
  sessionStorage.setItem('loggedInUser', JSON.stringify(user));
  setLoggedInUser(user);
};
const handleLogout = () => {
  sessionStorage.removeItem('loggedInUser');
  setLoggedInUser(null);
};
const authFetch = async (
  url: string,
  options: RequestInit = {}
) => {
  if (!loggedInUser?.token) {
    throw new Error('Authentication required. Please login.');
  }

  const headers = new Headers(options.headers);

  headers.set(
    'Authorization',
    `Bearer ${loggedInUser.token}`
  );

  return fetch(url, {
    ...options,
    headers
  });
};

  // ================= DSA STATES =================

  const [problems, setProblems] = useState<DsaProblem[]>([]);
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [solved, setSolved] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // ================= APTITUDE STATES =================

  const [aptitudeTests, setAptitudeTests] = useState<AptitudeTest[]>([]);
  const [testName, setTestName] = useState('');
  const [score, setScore] = useState('');
  const [testDate, setTestDate] = useState('');
  const [editingTestId, setEditingTestId] = useState<number | null>(null);

  // ================= STUDY GOAL STATES =================

  const [goals, setGoals] = useState<StudyGoal[]>([]);
  const [goalTitle, setGoalTitle] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [editingGoalId, setEditingGoalId] = useState<number | null>(null);

  // ================= COMPANY STATES =================

  const [companies, setCompanies] = useState<Company[]>([]);
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [applicationStatus, setApplicationStatus] = useState('Interested');
  const [eligibilityCriteria, setEligibilityCriteria] = useState('');
  const [editingCompanyId, setEditingCompanyId] = useState<number | null>(null);
// Interview Tracker
const [interviews, setInterviews] = useState<Interview[]>([]);
const [interviewCompanyName, setInterviewCompanyName] = useState('');
const [roundName, setRoundName] = useState('');
const [interviewDate, setInterviewDate] = useState('');
const [questionsAsked, setQuestionsAsked] = useState('');
const [result, setResult] = useState('Pending');
const [editingInterviewId, setEditingInterviewId] = useState<number | null>(null);
  // ================= COMMON STATES =================

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // ================= FETCH DSA =================

  const fetchProblems = async () => {
    try {
      const response = await authFetch(`${API}/dsa`);

      if (!response.ok) {
        throw new Error('Could not fetch DSA problems');
      }

      setProblems(await response.json());
    } catch {
      setMessage('Could not fetch DSA problems. Check backend connection.');
    }
  };

  // ================= FETCH APTITUDE =================

  const fetchAptitudeTests = async () => {
    try {
      const response = await authFetch(`${API}/aptitude`);

      if (!response.ok) {
        throw new Error('Could not fetch aptitude tests');
      }

      setAptitudeTests(await response.json());
    } catch {
      setMessage('Could not fetch aptitude tests.');
    }
  };

  // ================= FETCH STUDY GOALS =================

  const fetchGoals = async () => {
    try {
      const response = await authFetch(`${API}/goals`);

      if (!response.ok) {
        throw new Error('Could not fetch study goals');
      }

      setGoals(await response.json());
    } catch {
      setMessage('Could not fetch study goals. Check backend connection.');
    }
  };

  // ================= FETCH COMPANIES =================

  const fetchCompanies = async () => {
    try {
      const response = await authFetch(`${API}/companies`);

      if (!response.ok) {
        throw new Error('Failed to fetch companies');
      }

      setCompanies(await response.json());
    } catch {
      setMessage('Could not fetch companies.');
    }
  };
 
  // ================= LOAD ALL DATA =================

  useEffect(() => {
  if (!loggedInUser?.token) return;

  fetchProblems();
  fetchAptitudeTests();
  fetchGoals();
  fetchCompanies();
  fetchInterviews();

}, [loggedInUser?.token]);

  // ================= DSA FUNCTIONS =================

  const resetForm = () => {
    setTitle('');
    setTopic('');
    setDifficulty('Easy');
    setSolved(false);
    setEditingId(null);
  };

  const addProblem = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!title.trim() || !topic.trim()) {
      setMessage('Please enter problem title and topic.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const isEditing = editingId !== null;

      const response = await authFetch(
        isEditing ? `${API}/dsa/${editingId}` : `${API}/dsa`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title,
            topic,
            difficulty,
            solved,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Could not save DSA problem');
      }

      await fetchProblems();
      resetForm();

      setMessage(
        isEditing
          ? 'DSA problem updated successfully!'
          : 'DSA problem added successfully!'
      );
    } catch {
      setMessage('Failed to save DSA problem.');
    } finally {
      setLoading(false);
    }
  };

  const editProblem = (problem: DsaProblem) => {
    setEditingId(problem.id);
    setTitle(problem.title);
    setTopic(problem.topic);
    setDifficulty(problem.difficulty);
    setSolved(problem.solved);

    setMessage('Editing selected DSA problem.');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProblem = async (id: number) => {
    try {
      const response = await authFetch(`${API}/dsa/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      await fetchProblems();

      if (editingId === id) {
        resetForm();
      }

      setMessage('DSA problem deleted successfully!');
    } catch {
      setMessage('Could not delete DSA problem.');
    }
  };

  // ================= APTITUDE FUNCTIONS =================

  const resetAptitudeForm = () => {
    setTestName('');
    setScore('');
    setTestDate('');
    setEditingTestId(null);
  };

  const saveAptitudeTest = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!testName.trim() || score === '' || !testDate) {
      setMessage('Please fill all aptitude fields.');
      return;
    }

    const numericScore = Number(score);

    if (!Number.isFinite(numericScore) || numericScore < 0) {
      setMessage('Please enter a valid score.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const isEditing = editingTestId !== null;

      const response = await authFetch(
        isEditing
          ? `${API}/aptitude/${editingTestId}`
          : `${API}/aptitude`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            testName,
            score: numericScore,
            testDate,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Could not save aptitude test');
      }

      await fetchAptitudeTests();
      resetAptitudeForm();

      setMessage(
        isEditing
          ? 'Aptitude test updated successfully!'
          : 'Aptitude test added successfully!'
      );
    } catch {
      setMessage('Failed to save aptitude test.');
    } finally {
      setLoading(false);
    }
  };

  const editAptitudeTest = (test: AptitudeTest) => {
    setEditingTestId(test.id);
    setTestName(test.testName);
    setScore(String(test.score));
    setTestDate(test.testDate);

    setMessage('Editing selected aptitude test.');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteAptitudeTest = async (id: number) => {
    try {
      const response = await authFetch(`${API}/aptitude/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      await fetchAptitudeTests();

      if (editingTestId === id) {
        resetAptitudeForm();
      }

      setMessage('Aptitude test deleted successfully!');
    } catch {
      setMessage('Could not delete aptitude test.');
    }
  };

  // ================= STUDY GOAL FUNCTIONS =================

  const resetGoalForm = () => {
    setGoalTitle('');
    setTargetDate('');
    setEditingGoalId(null);
  };

  const saveGoal = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!goalTitle.trim() || !targetDate) {
      setMessage('Please enter goal title and target date.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const isEditing = editingGoalId !== null;

      const existingGoal = goals.find(
        (goal) => goal.id === editingGoalId
      );

      const response = await authFetch(
        isEditing
          ? `${API}/goals/${editingGoalId}`
          : `${API}/goals`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            goalTitle: goalTitle.trim(),
            targetDate,
            completed: existingGoal?.completed ?? false,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Could not save study goal');
      }

      await fetchGoals();
      resetGoalForm();

      setMessage(
        isEditing
          ? 'Study goal updated successfully!'
          : 'Study goal added successfully!'
      );
    } catch {
      setMessage('Failed to save study goal.');
    } finally {
      setLoading(false);
    }
  };

  const editGoal = (goal: StudyGoal) => {
    setEditingGoalId(goal.id);
    setGoalTitle(goal.goalTitle);
    setTargetDate(goal.targetDate);

    setMessage('Editing selected study goal.');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleGoal = async (goal: StudyGoal) => {
    try {
      const response = await authFetch(`${API}/goals/${goal.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          goalTitle: goal.goalTitle,
          targetDate: goal.targetDate,
          completed: !goal.completed,
        }),
      });

      if (!response.ok) {
        throw new Error('Could not update goal status');
      }

      await fetchGoals();

      setMessage(
        goal.completed
          ? 'Goal marked as pending.'
          : 'Congratulations! Goal completed!'
      );
    } catch {
      setMessage('Could not update goal status.');
    }
  };

  const deleteGoal = async (id: number) => {
    try {
      const response = await authFetch(`${API}/goals/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      await fetchGoals();

      if (editingGoalId === id) {
        resetGoalForm();
      }

      setMessage('Study goal deleted successfully!');
    } catch {
      setMessage('Could not delete study goal.');
    }
  };

  // ================= COMPANY FUNCTIONS =================

  const resetCompanyForm = () => {
    setCompanyName('');
    setRole('');
    setApplicationStatus('Interested');
    setEligibilityCriteria('');
    setEditingCompanyId(null);
  };

  const saveCompany = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!companyName.trim() || !role.trim()) {
      setMessage('Please enter company name and job role.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const isEditing = editingCompanyId !== null;

      const response = await authFetch(
        isEditing
          ? `${API}/companies/${editingCompanyId}`
          : `${API}/companies`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            companyName: companyName.trim(),
            role: role.trim(),
            applicationStatus,
            eligibilityCriteria: eligibilityCriteria.trim(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Could not save company');
      }

      await fetchCompanies();
      resetCompanyForm();

      setMessage(
        isEditing
          ? 'Company updated successfully!'
          : 'Company added successfully!'
      );
    } catch {
      setMessage('Failed to save company.');
    } finally {
      setLoading(false);
    }
  };

  const editCompany = (company: Company) => {
    setEditingCompanyId(company.id);
    setCompanyName(company.companyName);
    setRole(company.role);
    setApplicationStatus(company.applicationStatus);
    setEligibilityCriteria(company.eligibilityCriteria || '');

    setMessage('Editing selected company.');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteCompany = async (id: number) => {
    try {
      const response = await authFetch(`${API}/companies/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      await fetchCompanies();

      if (editingCompanyId === id) {
        resetCompanyForm();
      }

      setMessage('Company deleted successfully!');
    } catch {
      setMessage('Could not delete company.');
    }
  };

  // ================= DASHBOARD CALCULATIONS =================

  const solvedCount = problems.filter(
    (problem) => problem.solved
  ).length;

  const completedGoals = goals.filter(
    (goal) => goal.completed
  ).length;

  const pendingGoals = goals.filter(
    (goal) => !goal.completed
  ).length;

  const dsaPercentage =
    problems.length > 0
      ? Math.round((solvedCount / problems.length) * 100)
      : 0;

  const averageAptitudeScore =
    aptitudeTests.length > 0
      ? (
          aptitudeTests.reduce(
            (total, test) => total + test.score,
            0
          ) / aptitudeTests.length
        ).toFixed(2)
      : '0';

  const goalPercentage =
    goals.length > 0
      ? Math.round((completedGoals / goals.length) * 100)
      : 0;

  const overallProgress = Math.round(
    (dsaPercentage + goalPercentage) / 2
  );
  // FETCH ALL INTERVIEWS
const fetchInterviews = async () => {
  try {
    const response = await authFetch(`${API}/interviews`);
    if (!response.ok) throw new Error('Failed to fetch interviews');

    const data = await response.json();
    setInterviews(data);
  } catch (error) {
    console.error('Error fetching interviews:', error);
  }
};


// ADD INTERVIEW
const addInterview = async (e: React.FormEvent) => {
  e.preventDefault();

  const newInterview = {
    companyName: interviewCompanyName,
    roundName,
    interviewDate,
    questionsAsked,
    result
  };

  try {
    const response = await authFetch(`${API}/interviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newInterview)
    });

    if (!response.ok) throw new Error('Failed to add interview');

    await fetchInterviews();

    setInterviewCompanyName('');
    setRoundName('');
    setInterviewDate('');
    setQuestionsAsked('');
    setResult('Pending');
    setMessage('Interview added successfully!');
  } catch (error) {
    console.error('Error adding interview:', error);
    setMessage('Failed to add interview!');
  }
};


// EDIT INTERVIEW - LOAD DATA INTO FORM
const editInterview = (interview: Interview) => {
  setEditingInterviewId(interview.id);
  setInterviewCompanyName(interview.companyName);
  setRoundName(interview.roundName);
  setInterviewDate(interview.interviewDate);
  setQuestionsAsked(interview.questionsAsked);
  setResult(interview.result);
};


// UPDATE INTERVIEW
const updateInterview = async (e: React.FormEvent) => {
  e.preventDefault();

  if (editingInterviewId === null) return;

  const updatedInterview = {
    companyName: interviewCompanyName,
    roundName,
    interviewDate,
    questionsAsked,
    result
  };

  try {
    const response = await authFetch(
      `${API}/interviews/${editingInterviewId}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedInterview)
      }
    );

    if (!response.ok) throw new Error('Failed to update interview');

    await fetchInterviews();

    setEditingInterviewId(null);
    setInterviewCompanyName('');
    setRoundName('');
    setInterviewDate('');
    setQuestionsAsked('');
    setResult('Pending');
    setMessage('Interview updated successfully!');
  } catch (error) {
    console.error('Error updating interview:', error);
    setMessage('Failed to update interview!');
  }
};


// DELETE INTERVIEW
const deleteInterview = async (id: number) => {
  if (!window.confirm('Are you sure you want to delete this interview?')) {
    return;
  }

  try {
    const response = await authFetch(`${API}/interviews/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) throw new Error('Failed to delete interview');

    await fetchInterviews();
    setMessage('Interview deleted successfully!');
  } catch (error) {
    console.error('Error deleting interview:', error);
    setMessage('Failed to delete interview!');
  }
};


// CANCEL EDITING
const cancelInterviewEdit = () => {
  setEditingInterviewId(null);
  setInterviewCompanyName('');
  setRoundName('');
  setInterviewDate('');
  setQuestionsAsked('');
  setResult('Pending');
};
  // ================= PLACEMENT READINESS SCORE =================

const aptitudeProgress = Math.min(
  (Number(averageAptitudeScore) / 100) * 100,
  100
);

const companyProgress = Math.min(
  companies.length * 20,
  100
);

const placementReadinessScore = Math.round(
  dsaPercentage * 0.4 +
  aptitudeProgress * 0.25 +
  goalPercentage * 0.25 +
  companyProgress * 0.1
);

  // ================= CHART DATA =================

  const dsaChartData = [
    { name: 'Solved', value: solvedCount },
    { name: 'Unsolved', value: problems.length - solvedCount }
  ];

  const aptitudeChartData = aptitudeTests.map((test) => ({
    name: test.testName,
    score: test.score
  }));

  const goalChartData = [
    { name: 'Completed', value: completedGoals },
    { name: 'Pending', value: pendingGoals }
  ];

  const COLORS = ['#22c55e', '#ef4444'];
if (!loggedInUser) {
  return <Auth onLogin={handleLogin} />;
}
  // ================= UI =================

  return (
    <div className="app">

      {/* HEADER */}

     
<header className="header">
  <div className="header-content">
    <div>
      <h1>PrepTrack</h1>
      <p>Your Placement Preparation Companion</p>
      <p>Welcome, {loggedInUser?.name}!</p>
    </div>

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </div>
</header>



      <main className="container">

        {/* WELCOME */}

        <section className="welcome">
          <h2>Welcome to PrepTrack! 👋</h2>
          <p>
            Track your preparation. Achieve your placement goals.
          </p>
        </section>

        {/* DASHBOARD */}

{/* DASHBOARD */}

<section className="dashboard">

  <div className="card">
    <h3>DSA Problems</h3>
    <h2>{solvedCount} Solved</h2>
    <p>Total: {problems.length} Problems</p>
  </div>

  <div className="card">
    <h3>Aptitude</h3>
    <h2>{aptitudeTests.length} Tests</h2>
    <p>Track your aptitude practice progress.</p>
  </div>

  <div className="card">
    <h3>Study Goals</h3>
    <h2>{completedGoals} Completed</h2>
    <p>Total: {goals.length} | Pending: {pendingGoals}</p>
  </div>

  <div className="card">
    <h3>Companies</h3>
    <h2>{companies.length} Tracked</h2>
    <p>Track your placement applications.</p>
  </div>

  <div className="card">
    <h3>🎯 Placement Readiness</h3>
    <h2>{placementReadinessScore}%</h2>
    <p>Your placement preparation score</p>

    <div className="progress-track">
      <div
        className="progress-fill"
        style={{ width: `${placementReadinessScore}%` }}
      />
    </div>
  </div>

</section>


        {/* ANALYTICS DASHBOARD */}

        <section className="analytics-section">
          <h2>📊 Your Preparation Analytics</h2>

          <div className="dashboard">

            <div className="card">
              <h3>DSA Completion</h3>
              <h2>{dsaPercentage}%</h2>
              <p>{solvedCount} of {problems.length} problems solved</p>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${dsaPercentage}%` }}
                />
              </div>
            </div>

            <div className="card">
              <h3>Average Aptitude Score</h3>
              <h2>{averageAptitudeScore}</h2>
              <p>Across {aptitudeTests.length} tests</p>
            </div>

            <div className="card">
              <h3>Goal Completion</h3>
              <h2>{goalPercentage}%</h2>
              <p>{completedGoals} of {goals.length} goals completed</p>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${goalPercentage}%` }}
                />
              </div>
            </div>

            <div className="card">
              <h3>Overall Progress</h3>
              <h2>{overallProgress}%</h2>
              <p>Your preparation progress</p>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>

          </div>
        </section>

        {/* ANALYTICS CHARTS */}

        <section className="charts-section">

          <h2>📈 Detailed Performance Analysis</h2>

          <div className="charts-grid">

            <div className="chart-card">
              <h3>DSA Problems Analysis</h3>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={dsaChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {dsaChartData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h3>Aptitude Test Performance</h3>

              {aptitudeChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={aptitudeChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />

                    <Bar
                      dataKey="score"
                      fill="#2563eb"
                      name="Score"
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p>No aptitude test data available.</p>
              )}
            </div>

            <div className="chart-card">
              <h3>Study Goals Analysis</h3>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={goalChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {goalChartData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

          </div>
        </section>

        {/* DSA FORM */}

        <section className="form-section">

          <h2>
            {editingId !== null
              ? 'Edit DSA Problem'
              : 'Add DSA Problem'}
          </h2>

          <form onSubmit={addProblem}>

            <input
              type="text"
              placeholder="Problem title (e.g. Two Sum)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Topic (e.g. Arrays)"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={solved}
                onChange={(e) => setSolved(e.target.checked)}
              />
              Problem Solved
            </label>

            <button type="submit" disabled={loading}>
              {loading
                ? 'Saving...'
                : editingId !== null
                  ? 'Update DSA Problem'
                  : 'Save DSA Problem'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
              >
                Cancel
              </button>
            )}

          </form>
        </section>

        {/* APTITUDE FORM */}

        <section className="form-section">

          <h2>
            {editingTestId !== null
              ? 'Edit Aptitude Test'
              : 'Add Aptitude Test'}
          </h2>

          <form onSubmit={saveAptitudeTest}>

            <input
              type="text"
              placeholder="Test name (e.g. Quantitative Aptitude)"
              value={testName}
              onChange={(e) => setTestName(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Enter score"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              min="0"
              required
            />

            <input
              type="date"
              value={testDate}
              onChange={(e) => setTestDate(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading
                ? 'Saving...'
                : editingTestId !== null
                  ? 'Update Aptitude Test'
                  : '+ Add Aptitude Test'}
            </button>

            {editingTestId !== null && (
              <button
                type="button"
                onClick={resetAptitudeForm}
                disabled={loading}
              >
                Cancel
              </button>
            )}

          </form>
        </section>

        {/* STUDY GOALS FORM */}

        <section className="form-section">

          <h2>
            {editingGoalId !== null
              ? 'Edit Study Goal'
              : 'Add Study Goal'}
          </h2>

          <form onSubmit={saveGoal}>

            <input
              type="text"
              placeholder="Enter your goal (e.g. Complete 2 Java problems)"
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              required
            />

            <label>Target Date</label>

            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading
                ? 'Saving...'
                : editingGoalId !== null
                  ? 'Update Study Goal'
                  : '+ Add Study Goal'}
            </button>

            {editingGoalId !== null && (
              <button
                type="button"
                onClick={resetGoalForm}
                disabled={loading}
              >
                Cancel
              </button>
            )}

          </form>
        </section>

        {/* ================= COMPANY TRACKER ================= */}

        <section className="form-section">

          <h2>
            {editingCompanyId !== null
              ? 'Edit Company Application'
              : '🏢 Add Company Application'}
          </h2>

          <form onSubmit={saveCompany}>

            <input
              type="text"
              placeholder="Company Name (e.g. Amazon)"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Job Role (e.g. Software Engineer Intern)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />

            <select
              value={applicationStatus}
              onChange={(e) => setApplicationStatus(e.target.value)}
            >
              <option value="Interested">Interested</option>
              <option value="Applied">Applied</option>
              <option value="Online Assessment">Online Assessment</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <textarea
              placeholder="Eligibility Criteria (e.g. CGPA 7.5+, Java, DSA)"
              value={eligibilityCriteria}
              onChange={(e) => setEligibilityCriteria(e.target.value)}
              rows={3}
            />

            <button type="submit" disabled={loading}>
              {loading
                ? 'Saving...'
                : editingCompanyId !== null
                  ? 'Update Company'
                  : '+ Add Company'}
            </button>

            {editingCompanyId !== null && (
              <button
                type="button"
                onClick={resetCompanyForm}
                disabled={loading}
              >
                Cancel
              </button>
            )}

          </form>
        </section>
        {/* INTERVIEW TRACKER FORM */}
<section className="form-section">
  <h2>
    {editingInterviewId !== null
      ? 'Edit Interview'
      : 'Add Interview'}
  </h2>

  <form
    onSubmit={
      editingInterviewId !== null
        ? updateInterview
        : addInterview
    }
  >
    <input
      type="text"
      placeholder="Company Name"
      value={interviewCompanyName}
      onChange={(e) =>
        setInterviewCompanyName(e.target.value)
      }
      required
    />

    <input
      type="text"
      placeholder="Round Name (Technical, HR, etc.)"
      value={roundName}
      onChange={(e) => setRoundName(e.target.value)}
      required
    />

    <input
      type="date"
      value={interviewDate}
      onChange={(e) => setInterviewDate(e.target.value)}
      required
    />

    <textarea
      placeholder="Questions Asked"
      value={questionsAsked}
      onChange={(e) => setQuestionsAsked(e.target.value)}
      rows={4}
    />

    <select
      value={result}
      onChange={(e) => setResult(e.target.value)}
    >
      <option value="Pending">Pending</option>
      <option value="Passed">Passed</option>
      <option value="Failed">Failed</option>
    </select>

    <button type="submit">
      {editingInterviewId !== null
        ? 'Update Interview'
        : 'Add Interview'}
    </button>

    {editingInterviewId !== null && (
      <button type="button" onClick={cancelInterviewEdit}>
        Cancel
      </button>
    )}
  </form>
</section>

        {/* DSA LIST */}

        <section className="problems-section">

          <h2>My DSA Problems</h2>

          <div className="problem-list">

            {problems.map((problem) => (
              <div className="problem-card" key={problem.id}>

                <h3>{problem.title}</h3>
                <p>Topic: {problem.topic}</p>
                <p>Difficulty: {problem.difficulty}</p>

                <span className={problem.solved ? 'solved' : 'pending'}>
                  {problem.solved ? 'Solved' : 'Not Solved'}
                </span>

                <button
                  type="button"
                  onClick={() => editProblem(problem)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteProblem(problem.id)}
                >
                  Delete
                </button>

              </div>
            ))}

            {problems.length === 0 && (
              <p>No DSA problems added yet.</p>
            )}

          </div>
        </section>

        {/* APTITUDE HISTORY */}

        <section className="problems-section">

          <h2>My Aptitude Test History</h2>

          <div className="problem-list">

            {aptitudeTests.map((test) => (
              <div className="problem-card" key={test.id}>

                <h3>{test.testName}</h3>
                <p>Score: {test.score}</p>
                <p>Date: {test.testDate}</p>

                <button
                  type="button"
                  onClick={() => editAptitudeTest(test)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteAptitudeTest(test.id)}
                >
                  Delete
                </button>

              </div>
            ))}

            {aptitudeTests.length === 0 && (
              <p>No aptitude tests added yet.</p>
            )}

          </div>
        </section>

        {/* STUDY GOALS LIST */}

        <section className="problems-section">

          <h2>My Study Goals 🎯</h2>

          <div className="problem-list">

            {goals.map((goal) => (
              <div className="problem-card" key={goal.id}>

                <h3>{goal.goalTitle}</h3>

                <p>Target Date: {goal.targetDate}</p>

                <p>
                  Status:{' '}
                  <span className={goal.completed ? 'solved' : 'pending'}>
                    {goal.completed ? 'Completed' : 'Pending'}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => toggleGoal(goal)}
                >
                  {goal.completed
                    ? 'Mark as Pending'
                    : 'Mark as Completed'}
                </button>

                <button
                  type="button"
                  onClick={() => editGoal(goal)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteGoal(goal.id)}
                >
                  Delete
                </button>

              </div>
            ))}

            {goals.length === 0 && (
              <p>No study goals added yet. Create your first goal!</p>
            )}

          </div>
        </section>

        {/* COMPANY APPLICATION LIST */}

        <section className="problems-section">

          <h2>🏢 My Placement Applications</h2>

          <div className="problem-list">

            {companies.map((company) => (
              <div className="problem-card" key={company.id}>

                <h3>{company.companyName}</h3>

                <p>
                  <strong>Role:</strong> {company.role}
                </p>

                <p>
                  <strong>Application Status:</strong>{' '}
                  <span className="pending">
                    {company.applicationStatus}
                  </span>
                </p>

                <p>
                  <strong>Eligibility:</strong>{' '}
                  {company.eligibilityCriteria || 'Not specified'}
                </p>

                <button
                  type="button"
                  onClick={() => editCompany(company)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteCompany(company.id)}
                >
                  Delete
                </button>

              </div>
            ))}

            {companies.length === 0 && (
              <p>No company applications added yet. Start tracking your placements!</p>
            )}

          </div>
        </section>
        {/* INTERVIEW HISTORY */}

<section className="list-section">
  <h2>Interview History</h2>

  {interviews.length === 0 ? (
    <p>No interviews added yet. Start tracking your interviews!</p>
  ) : (
    <div className="company-list">
      {interviews.map((interview) => (
        <div className="company-card" key={interview.id}>

          <h3>{interview.companyName}</h3>

          <p>
            <strong>Round:</strong> {interview.roundName}
          </p>

          <p>
            <strong>Interview Date:</strong> {interview.interviewDate}
          </p>

          <p>
            <strong>Questions Asked:</strong>{' '}
            {interview.questionsAsked || 'Not recorded'}
          </p>

          <p>
            <strong>Result:</strong> {interview.result}
          </p>

          <div className="action-buttons">

            <button
              type="button"
              onClick={() => editInterview(interview)}
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => deleteInterview(interview.id)}
            >
              Delete
            </button>

          </div>

        </div>
      ))}
    </div>
  )}
</section>
        {/* MESSAGE */}

        {message && (
          <p className="message">{message}</p>
        )}

      </main>

      {/* FOOTER */}

      <footer>
        <p>
          © 2026 PrepTrack | Keep Learning. Keep Growing.
        </p>
      </footer>

    </div>
  );
}

export default App;

