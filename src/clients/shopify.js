const { createStorefrontClient } = require('@shopify/hydrogen-react')

const client = createStorefrontClient({
    privateStorefrontToken: '58ddf3782ed439ea02b5c51c6825e95c',
    storeDomain: 'https://8fd736-2.myshopify.com',
    storefrontApiVersion: '2023-07'
})

export default client
