import React from "react";
import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import EmailForm from "./Pages/EmailForm";
import BookForm from "./Pages/BookForm";
import MovieForm from "./Pages/MovieForm";
import TranslateForm from "./Pages/TranslateForm";
import TravelForm from "./Pages/TravelPlanForm";
import ArticleForm from "./Pages/ArticleForm"; 
import "./App.css";
import AIChatForm from "./Pages/AIChatForm";

function App() {
  return (
    <Router>
      <div className="min-h-screen w-full flex flex-col items-center justify-center p-0 m-0">

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/email" element={<EmailForm />} />
          <Route path="/books" element={<BookForm />} />
          <Route path="/movies" element={<MovieForm />} />
          <Route path="/translate" element={<TranslateForm />} />
          <Route path="/travel" element={<TravelForm />} />
          <Route path="/article" element={<ArticleForm />} />
          <Route path="/ask-ai" element={<AIChatForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
