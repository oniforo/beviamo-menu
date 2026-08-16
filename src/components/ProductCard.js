import Link from 'next/link'
import Image from 'next/image'

import { useProduct, AddToCartButton } from '@shopify/hydrogen-react'

const ProductCard = () => {
	const { product } = useProduct()
	return (
		<div key={product.id} className='border text-center rounded-lg overflow-hidden'>
			<Link href={`cervejas/${product.handle}`}>
				<Image
					src={product.images.nodes[0].url}
					alt={product.title}
					height={500} width={500}
					className='cursor-pointer'
				/>
			</Link>
			<div className='m-2'>
				<div className='text-lg truncate'>{product.title}</div>
				<div>{product.vendor}</div>
				<div className='font-bold'>R$ {Number(product.priceRange.maxVariantPrice.amount).toFixed(2)}</div>				
			</div>
		</div>
	)
}

export default ProductCard