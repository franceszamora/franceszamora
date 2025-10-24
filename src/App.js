import React from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <NavBar />
      <main>
        <section id="home"><Hero /></section>
        <section id="education"><Education /></section>
        <section id="experience"><Experience /></section>
        <section id="portfolio"><Portfolio /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  );
}