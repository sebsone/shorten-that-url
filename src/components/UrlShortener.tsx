import React, { useEffect, useState } from 'react'
import { ClipboardCopyIcon, LinkIcon, CheckIcon } from 'lucide-react'
import { UrlMapping } from '../types/UrlMapping'

export default function UrlShortener() {
    const [url, setUrl] = useState<string>('')
    const [shortenedUrls, setShortenedUrls] = useState<UrlMapping[]>([]) //TODO: change to cache
    const [resultUrl, setResultUrl] = useState<string>('')
    const [error, setError] = useState<string>('')
    const [copied, setCopied] = useState<boolean>(false)

    // Load saved URLs from localStorage on component mount
    useEffect(() => {
        console.log('Loading saved URLs')
        const savedUrls = localStorage.getItem('shortenedUrls')
        if (savedUrls) {
        try {
            const parsed = JSON.parse(savedUrls)
            setShortenedUrls(parsed.map((item: any) => ({
                ...item,
                createdAt: new Date(item.createdAt)
            })))
        } catch (error) {
            console.error('Error loading saved URLs:', error)
        }
        }
    }, [])

    // Save URLs to localStorage whenever shortenedUrls changes
    useEffect(() => {
        localStorage.setItem('shortenedUrls', JSON.stringify(shortenedUrls))
    }, [shortenedUrls])

    const generateShortId = (): string => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        let result = ''
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length))
        }
        return result
    }

    const isValidUrl = (urlString: string): boolean => {
        try {
            new URL(urlString)
            return true
        } catch {
            return false
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (!url.trim()) {
            setError('Please enter a URL')
            return
        }

        // Add protocol if missing
        let formattedUrl = url.trim()
        if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
            formattedUrl = 'https://' + formattedUrl
        }

        if (!isValidUrl(formattedUrl)) {
            setError('Please enter a valid URL')
            return
        }

        // Check if URL already exists
        const existingUrl = shortenedUrls.find(item => item.originalUrl === formattedUrl)
        if (existingUrl) {
            setResultUrl(existingUrl.shortUrl)
            return
        }

        const shortId = generateShortId()
        const newMapping: UrlMapping = {
            id: shortId,
            originalUrl: formattedUrl,
            shortUrl: `${window.location.origin}/${shortId}`,
            createdAt: new Date()
        }

        setShortenedUrls(prev => [newMapping, ...prev])
        setResultUrl(newMapping.shortUrl)
        setUrl('')
    }

    const copyToClipboard = async (shortUrl: string) => {
        try {
            await navigator.clipboard.writeText(shortUrl)
            setCopied(true)
            setTimeout(() => setCopied(false), 5000)
        } catch (error) {
            console.error('Failed to copy:', error)
        }
    }

    return (
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
          <div className="text-center mb-6">
            <div className="mx-auto h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <LinkIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h2 className="mt-3 text-lg font-medium text-gray-900">
              Shorten That URL
            </h2>
            <p className="mt-1 text-sm text-gray-500">
                Create short, memorable links for your URLs
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="url"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                URL to shorten
              </label>
              <input
                type="text"
                id="url"
                className={`block w-full px-3 py-2 border ${error ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                placeholder="https://example.com/very/long/url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              Shorten URL
            </button>
          </form>
          {shortenedUrls.length > 0 && (
            <div className="mt-6 p-4 bg-gray-50 rounded-md">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Shortened URL
              </label>
              <div className="flex">
                <input
                  type="text"
                  readOnly
                  className="block w-full px-3 py-2 border border-gray-300 rounded-l-md bg-gray-100 text-gray-900"
                  value={resultUrl}
                />
                <button
                  onClick={() => copyToClipboard(resultUrl)}
                  className="px-3 py-2 border border-l-0 border-gray-300 rounded-r-md bg-gray-50 hover:bg-gray-100"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <CheckIcon className="h-5 w-5 text-green-600" />
                  ) : (
                    <ClipboardCopyIcon className="h-5 w-5 text-gray-500" />
                  )}
                </button>
              </div>
              {copied && (
                <p className="mt-1 text-sm text-green-600">Copied to clipboard!</p>
              )}
            </div>
          )}
        </div>
    )
}

