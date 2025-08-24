import Header from "./components/Header";

export default function App() {
  return (
    <>
      <Header />
      <main style={{ maxWidth: 1024, margin: "24px auto", padding: "0 16px" }}>
        <h2>Welcome to MyWebsite</h2>
        <p>This is a simple React project with a responsive navbar.</p>
      </main>
    </>
  );
}