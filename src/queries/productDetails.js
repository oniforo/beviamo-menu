const query = `
    {
        product(handle: "$handle") {            
            compareAtPriceRange {
                maxVariantPrice {
                    amount
                    currencyCode
                }
            }
            description
            descriptionHtml
            id
            images(first: 4) {
                nodes {
                    url
                    altText
                }
            }
            priceRange {
                maxVariantPrice {
                    amount
                    currencyCode
                }
            }
            metafields(identifiers: [
                { namespace: "custom", key: "abv" }
                { namespace: "custom", key: "ibu" }
                { namespace: "custom", key: "link_untappd" }
                { namespace: "custom", key: "nota_untappd" }
                { namespace: "custom", key: "pasteurizada" }
                { namespace: "custom", key: "validade" }
                { namespace: "custom", key: "volume" }
            ]) {
                key
                value
            }
            productType
            tags
            title
            totalInventory
            vendor
        }        
    }
`

export default query