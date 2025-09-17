import { Routes, Route, useNavigate } from "react-router-dom";
import About from "./About";
import Footer from "./Footer";
import Header from "./Header";
import Home from "./Home";
import Nav from "./Nav";
import NewPost from "./NewPost";
import PostPage from "./PostPage";
import Missing from "./Missing";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import api from "./api/Posts"
import useWindoSize from "./hooks/useWindowSize";
import {DataProvider} from "./context/DataContext"
function App() {
  
  return (
   
        <div className="App">
           <DataProvider>
          <Header title="Harsha Social Media"  />
          <Nav />

        <Routes>
      
      <Route
        path="/"
        element={<Home  />}
      />
      
      <Route
        path="/post"
        element={
          <NewPost
            
          />
        }
      />
      <Route
        path="/post/:id"
        element={<PostPage />}
      />

      <Route path="/about" element={<About />} />
      <Route path="*" element={<Missing />} />
    </Routes>


          <Footer />
    </DataProvider>      
    </div>
  );
}

export default App;
