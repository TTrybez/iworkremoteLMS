import { Link, Route, Routes } from "react-router";

function HomePage() {
  return (
    <main className="welcome">
      <p className="eyebrow">Learning Management System</p>
      <h1>Welcome to iWorkRemote</h1>
      <p>Your learning workspace is getting ready.</p>
      <Link className="welcome-link" to="/student">
        Student workspace
      </Link>
    </main>
  );
}

function StudentWorkspace() {
  return (
    <main className="welcome">
      <p className="eyebrow">Student workspace</p>
      <h1>Your learning space is coming together.</h1>
      <p>This route is ready for the student workflow milestone.</p>
      <Link className="welcome-link" to="/">
        Back to home
      </Link>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="welcome">
      <p className="eyebrow">Page not found</p>
      <h1>We couldn’t find that page.</h1>
      <Link className="welcome-link" to="/">
        Return to iWorkRemote
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/student" element={<StudentWorkspace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
