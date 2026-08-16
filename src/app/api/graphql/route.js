import { NextResponse } from 'next/server'

export async function POST(request) {

    const { url, headers, query } = await request.json()

    const response = await fetch(url, {
        body: JSON.stringify({ query }),
        headers: { 
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': '58ddf3782ed439ea02b5c51c6825e95c'
        },
        method: 'POST'
    })

    if (!response.ok) {
        throw new Error(response.statusText)
    }
    
    const json = await response.json()
      
    return NextResponse.json({
        data: json.data
    })

}