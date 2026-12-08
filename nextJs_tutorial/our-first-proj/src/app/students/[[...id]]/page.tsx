

export default async function DynamicParam({ params }: {
    params: Promise<
        {
            id: string[] | undefined,
        }>
}) {
    const { id } = await params
    return (

        <>
            {
                (id != undefined) ? (id.map((p, index) => (
                    <div key={index}>
                        <p>
                            param{index}:{p}
                        </p>

                    </div>
                ))) : (
                    <>
                        <p> id is undefined</p>
                    </>
                )}
        </>
    )
}