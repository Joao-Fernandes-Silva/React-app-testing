function Client(info) {
    return (
        <>
            <tr>
                <th>{info.id}</th>
                <th>{info.name}</th>
                <th>{info.age}</th>
                <th>{info.carId}</th>
            </tr>
        </>
    )
}

export default Client;