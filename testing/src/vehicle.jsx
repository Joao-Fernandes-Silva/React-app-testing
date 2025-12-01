function Car({ brand, color, kms }) {
    return (
        <tr>
            <th>{brand}</th>
            <th>{color}</th>
            <th>{kms}</th>
        </tr>
    );
}

export default Car;