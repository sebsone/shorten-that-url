import React from 'react'
import UrlShortener from './components/UrlShortener'
import { Redirect } from './components/Redirect'    


const App = () => {
    // Check if we're on a redirect path (shortened URL)
    const isRedirectPath = window.location.pathname !== '/' && window.location.pathname.length > 1
    
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <main className="flex-1 flex items-center justify-center px-4 py-12">
                {isRedirectPath ? 
                    <Redirect />
                : <UrlShortener />
                }
            </main>
        </div>
    )
}

export default App