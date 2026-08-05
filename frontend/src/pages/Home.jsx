import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import UploadResume from "../components/UploadResume";
import JobDescription from "../components/JobDescription";
import AnalyzeButton from "../components/AnalyzeButton";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <UploadResume />
      <JobDescription />
      <AnalyzeButton />
      <Footer />
    </>
  );
}

export default Home;