'use client'

import { useState } from 'react'

import { ShopifyProvider, CartProvider } from '@shopify/hydrogen-react'
import { Drawer } from '@mui/material'

import Cart from '@/components/Cart'

export default function Context({ children }) {

    const [drawerOpen, setDrawerOpen] = useState(false)

    return (
        <ShopifyProvider
            storeDomain='https://8fd736-2.myshopify.com'
            storefrontToken='d7dee698287f752cfc3dcd351ed3dd7e'
            storefrontApiVersion='2023-07'
            countryIsoCode='BR'
            languageIsoCode='pt'
        >
            <CartProvider                
                onCreateComplete={() => setDrawerOpen(true)}            
                onLineAddComplete={() => setDrawerOpen(true)}
            >
                <Drawer 
                    anchor='right' 
                    open={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                >
                    <Cart />
                </Drawer>
                <main>{children}</main>
            </CartProvider>
        </ShopifyProvider>
        
    )
}