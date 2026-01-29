import { Link, NavLink } from 'react-router-dom'

export function Navigation(){
    return (
        <>
        <nav>
            <div to = '/'>
                <Link>React Routing Tutorial</Link>
            </div>
            <ul>
                <li>
                    <NavLink to = '/' end>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to = '/about' end>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink to = '/users' end>
                        User
                    </NavLink>
                </li>
                <li>
                    <NavLink to = '/contact' end>
                        Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
        </>
    )
}