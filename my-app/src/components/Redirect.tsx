import { LinkIcon } from 'lucide-react';
import { useEffect, useState } from 'react'
import { UrlMapping } from '../types/UrlMapping';

export const Redirect = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const handleRedirect = () => {
      // Get the short ID from the URL path
      const path = window.location.pathname.substring(1) // Remove leading slash
      
      if (!path) {
        setError('Invalid short URL')
        setLoading(false)
        return
      }

      // Get saved URLs from localStorage
      const savedUrls = localStorage.getItem('shortenedUrls')
      if (!savedUrls) {
        setError('Short URL not found')
        setLoading(false)
        return
      }

      try {
        const parsed: UrlMapping[] = JSON.parse(savedUrls)
        const urlMapping = parsed.find(item => item.id === path)
        
        if (urlMapping) {
          // Redirect to the original URL
          window.location.href = urlMapping.originalUrl
        } else {
          setError('Short URL not found')
          setLoading(false)
        }
      } catch (error) {
        console.error('Error parsing saved URLs:', error)
        setError('Short URL not found')
        setLoading(false)
      }
    }

    handleRedirect()
  }, [])

  if (loading) {
    return (
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <div className="text-center my-6 text-lg">
          Redirecting...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <div className="text-center mb-6 text-lg">
          <div className="mx-auto h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
            <LinkIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="mt-3 mb-4 text-lg font-medium text-gray-900">
            Shorten That URL
          </h2>
          <p className="text-sm my-6">{error}</p>
          <a className="text-sm mt-4 font-bold underline"
            href="/">
            Go to Homepage
          </a>
        </div>
      </div>
    )
  }

  return null
}
