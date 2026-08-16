const query = `
    query {
        collection(handle: "menu-churrasco") {
            id
            title 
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
                    variants(first: 1) {
                        nodes {                        
                            id
                            selectedOptions {                            
                                name
                                value   
                            }
                        }
                    }
                    vendor
                }
            }
        }
    }
`

export default query