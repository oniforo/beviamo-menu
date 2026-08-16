'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

import client from '@/clients/shopify'
import productQuery from '@/queries/productDetails'

import Rating from '@mui/material/Rating'
import Container from '@mui/material/Container'

const ProductGallery = ({ data, className }) => {
    return (
        <div className={'grid grid-cols-3 gap-4 mt-4 '.concat(className)}>
            <div className='grid gap-4 col-span-1'>
                <Image className='border'
                    src={data.images.nodes[0]?.url}
                    alt={data.images.nodes[0]?.altText}
                    width={500} height={500}
                />
                {
                    data.images.nodes[1] &&
                    <Image className='border'
                        src={data.images.nodes[1].url}
                        alt={data.images.nodes[1].altText}
                        width={500} height={500}
                    />
                }
            </div>
            <Image className='col-span-2 border'
                src={data.images.nodes[0].url}
                alt={data.images.nodes[0].altText}
                width={500} height={500}
            />
        </div>
    )
}

export default function ProductDetails({ params }) {

    const [data, setData] = useState()

    useEffect(() => {
        const getData = async () => {
            let response, json
            response = await fetch('/api/graphql', {
                body: JSON.stringify({
                    url: client.getStorefrontApiUrl(),
                    headers: client.getPrivateTokenHeaders(),
                    query: productQuery.replace('$handle', params.slug)
                }),
                method: 'POST'
            })
            json = await response.json()
            setData(json.data.product)
            
        }
        getData()
    }, [])

    return (
        <main>
            <Container maxWidth='xl'>
                {
                    data &&
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <div className='mt-4 sm:hidden'>Beviamo &gt; Cervejas &gt; {data.title}</div>
                            <ProductGallery data={data} />
                        </div>
                        <div className='sm:mt-4'>
                            <div>
                                <div className='mb-4 hidden sm:block'>Beviamo &gt; Cervejas &gt; {data.title}</div>
                                <ProductGallery data={data} className='hidden' />
                            </div>
                            <div className=''>{data.vendor}</div>
                            <div className='text-2xl font-bold'>{data.title}</div>
                            {/* <div className=''>{data.totalInventory}</div> */}
                            <div className='flex items-center mb-4'>
                                <Rating
                                    value={JSON.parse(data.metafields.filter(metafield => metafield?.key == 'nota_untappd')[0].value).value}
                                    precision={0.25}
                                    readOnly
                                />
                                <div className='ml-2 text-sm'>
                                    {JSON.parse(data.metafields.filter(metafield => metafield?.key == 'nota_untappd')[0].value).value}
                                </div>
                            </div>
                            <div className=''>{data.productType}</div>
                            <div className='text-2xl'>R$ {Number(data.priceRange.maxVariantPrice.amount).toFixed(2)}</div>
                            <div className='my-4'>{data.description}</div>
                            {/* <div className='font-bold'>Acrescentar informações adicionais</div>
                            <div className='font-bold'>Colocar opções de compra</div> */}
                        </div>
                    </div>
                }
                
                <div className='flex'>
                    {/* <pre className='border m-4 w-1/4 h-1/2 overflow-scroll text-xs right-0'>
                        {JSON.stringify(data, null, 4)}
                    </pre>
                    <pre className='border m-4 w-1/4 h-1/2 overflow-scroll text-xs right-0'>
                        {JSON.stringify(related, null, 4)}
                    </pre> */}
                </div>
            </Container>
        </main>
    )
}