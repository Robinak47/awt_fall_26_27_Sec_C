import Image from "next/image";
import Header from "./components/Header";
import CareerObj from "./components/CareerObj";
import Education from "./components/Education";

export default function Home() {
  return (
    <>
      <Header></Header>
      <CareerObj></CareerObj>
      <Education></Education>
    </>
  );
}
