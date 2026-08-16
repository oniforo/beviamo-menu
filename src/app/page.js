'use client'

import { useEffect, useState } from 'react'

import ProductCard from '@/components/ProductCard'

import client from '@/clients/shopify'
import query from '@/queries/productCard'

import { ProductProvider } from '@shopify/hydrogen-react'

import { Container } from '@mui/material'

export default function Home() {

	const [data, setData] = useState()

	useEffect(() => {
		const getData = async () => {
			const response = await fetch('/api/graphql', {
				body: JSON.stringify({
					url: client.getStorefrontApiUrl(),
					headers: client.getPrivateTokenHeaders(),
					query: query.replace('$first', 12)
				}),
				method: 'POST'
			})
			const json = await response.json()
			if (!response.ok) {
				throw new Error(response.statusText)
			}
			setData(json.data.collection.products.nodes)
		}
		getData()
	}, [])

	return (
		<div>
			
			<Container maxWidth='xl'>
				{/* <SectionTitle 
					title='Seleção Beviamo' 
					subtitle='Cervejas diretamente da nossa curadoria, selecionadas para você ter a melhor experiência possível.'
				/>				 */}
				<div className='grid lg:grid-cols-6 md:grid-cols-4 grid-cols-2 gap-4 my-4'>
					{
						data &&
						data.map(product => (
							<ProductProvider key={product.id} data={product}>
								<ProductCard />
							</ProductProvider>

						))
					}
				</div>
				{/* <pre className='border m-4 w-1/4 h-1/2 overflow-scroll text-xs right-0 absolute'>				
					{data && JSON.stringify(data, null, 4)}
				</pre> */}
			</Container>
		</div>
	)
}