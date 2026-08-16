import Link from 'next/link'
import Image from 'next/image'

import { useCart, useCartLine } from '@shopify/hydrogen-react'

import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'

const CartLine = () => {
    
    const { linesUpdate, linesRemove } = useCart()
    const line = useCartLine()
    
    return (
        <div key={line.id} className='my-4 flex overflow-hidden'>
            <Link href={`cervejas/${line.merchandise.product.handle}`}>
                <Image
                    src={line.merchandise.image.url}
                    alt={line.merchandise.image.altText}
                    height={100} width={100}
                    className='cursor-pointer'
                />
            </Link>
            <div className='mb-2 mx-8 grow'>
                <div className='text-lg font-bold mb-2'>{line.merchandise.product.title}</div>
                <div className='flex w-fit'>
                    <div
                        className='w-8 border rounded-full text-center cursor-pointer'
                        onClick={() => linesUpdate([{ id: line.id, quantity: line.quantity - 1 }])}
                    >
                        -
                    </div>
                    <div className='w-8 text-center'>{line.quantity}</div>
                    <div
                        className='w-8 px-4 border rounded-full flex justify-center cursor-pointer'
                        onClick={() => linesUpdate([{ id: line.id, quantity: line.quantity + 1 }])}
                    >
                        +
                    </div>
                </div>

                {/* <div>R$ {Number(line.merchandise.price.amount).toFixed(2)}</div> */}
            </div>
            <div className='flex flex-col items-end'>
                <div className='mb-2'>R$ {Number(line.cost.totalAmount.amount).toFixed(2)}</div>
                <DeleteOutlineIcon
                    sx={{ color: 'darkred' }}
                    className='cursor-pointer'
                    onClick={() => linesRemove([line.id])}
                />
            </div>
        </div>
    )
}

export default CartLine