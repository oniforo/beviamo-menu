const SectionTitle = ({ title, subtitle }) => {
    return (
        <div className='my-8'>
            <div className='text-4xl font-bold'>{title}</div>
            <div className='text-xl'>{subtitle}</div>
        </div>
    )
}

export default SectionTitle