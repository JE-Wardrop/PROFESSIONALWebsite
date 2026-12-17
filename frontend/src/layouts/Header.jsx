import '../index.css'
import './header.css'

function Header() {
    return (
        <>
                <nav className="nav">
                <a href="/">JE-WARDROP.WORK</a>
                        <ul>
                                <li><a href="/about">About</a></li>
                                <li><a href="/tutorials">Tutorials</a></li>
                                <li><a href="/references">References</a></li>
                                <li><a href="/apps">Apps</a></li>
                                <li><a href="/caseStudy">Case Studies</a></li>
                        </ul>
                </nav>
        </>
    )
    }

export default Header