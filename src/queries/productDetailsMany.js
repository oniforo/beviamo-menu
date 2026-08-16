const query = `
    {
        products(first: 5) {
            nodes {
                compareAtPriceRange {
                    maxVariantPrice {
                        amount
                        currencyCode
                    }
                }
                id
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
    }
`

export default query