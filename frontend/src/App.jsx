import { Routes, Route, BrowserRouter } from 'react-router-dom'

import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ReferencesPage from './pages/ReferencesPage'
import TutorialsPage from './pages/TutorialsPage'
import AppsRedirect from './pages/AppsRedirect'
// Case Study Routes
// import CaseStudyName from './pages/caseStudy/CaseStudyName'

function App() {

    return (
        <>
            
            <BrowserRouter>
                    <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/tutorials" element={<TutorialsPage />} />
                            <Route path="/references" element={<ReferencesPage />} />
                            <Route path="/apps" element={<AppsRedirect />} />

                            {/* <Route path="/caseStudyName" element={<CaseStudyName />} /> */}
                    </Routes>
            </BrowserRouter> 
        </>
    )
    }

export default App
