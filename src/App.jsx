import Navbar from "./componets/Navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <h1>Responsive Navbar</h1>
        <p>Resize the window to see desktop, tablet and mobile layouts.</p>
      </main>
    </>
  );
}
