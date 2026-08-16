import Link from 'next/link'
import Image from 'next/image'

import { useCart, CartCheckoutButton } from '@shopify/hydrogen-react'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'

const Cart = () => {

    const { lines, linesUpdate, linesRemove, cost } = useCart()

    return (
        <div className='border p-4'>
            <div className='text-2xl'>CART SAMPLE</div>
            {/* <div>cart lines: {JSON.stringify(lines)}</div> */}
            {/* <div>cart attributes: {JSON.stringify(attributes)}</div> */}
            {/* <div>cart status: {status}</div> */}
            {/* <div>cart id: {id}</div> */}
            {/* <div>cart error: {error}</div> */}

            <div className='border p-4'>
                {
                    lines.map(line => (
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
                    ))
                }
                <div>subtotalAmount: R$ {Number(cost?.subtotalAmount?.amount).toFixed(2)}</div>
                <div>totalAmount: R$ {Number(cost?.totalAmount?.amount).toFixed(2)}</div>
                <div>totalDutyAmount: R$ {Number(cost?.totalDutyAmount?.amount).toFixed(2)}</div>
                <div>totalTaxAmount: R$ {Number(cost?.totalTaxAmount?.amount).toFixed(2)}</div>
                <Link href='/carrinho' className='border px-4 py-1 rounded-lg'>
                    Ir para o carrinho
                </Link>
            </div>

        </div>
    )    
}

export default Cart