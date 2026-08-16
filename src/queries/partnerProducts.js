const query = `
    {
        collections(first: 99) {
            nodes {
                description
                handle
                id
                image {
                    altText
                    url
                }
                metafield(namespace: "custom", key: "location") {                
                    value
                }
                products(first: 99) {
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
                    productType
                    title            
                    vendor
                }
                }
                title
            }
        }
    }
`

export default query