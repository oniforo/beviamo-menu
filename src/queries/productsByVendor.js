const query = `
    {        
        products(query: "vendor:'$vendor'", first: 99) {
            nodes {
                compareAtPriceRange {
                    maxVariantPrice {
                        amount
                        currencyCode
                    }
                }
                handle
                id
                images(first: 1) {
                    nodes {
                        url
                    }
                }
                priceRange {
                    maxVariantPrice {
                        amount
                        currencyCode
                    }
                }            
                title
                vendor
            }
        }        
    }
`

export default query