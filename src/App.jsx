import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/home'
import Categories from './pages/Categories'
import Media from './pages/media'
import CreateArticles from './pages/createarticles'
import Jobtitles from './pages/Jobtitles'
import Tags from './pages/tags'
import Articles from './pages/aritcles'
import HomeArticles from './pages/homearticles'
import Users from './pages/users'
import Settings from './pages/settings'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/media" element={<Media />} />
        <Route path="/createarticles" element={<CreateArticles />} />
        <Route path="/jobtitles" element={<Jobtitles />} />
        <Route path="/tags" element={<Tags />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/homearticles" element={<HomeArticles />} />
        <Route path="/users" element={<Users />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
