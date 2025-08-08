import Header from "./Components/Header";
import Hero from "./Components/Hero-Section";
import Projects from "./Components/Projects";

function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="lg:px-48 md:px-24 sm:px-10">{children}</main>
    </>
  );
}
function App() {
  return (
    <>
      <Layout>
        <Hero />
        <Projects />
      </Layout>
    </>
  );
}

export default App;
