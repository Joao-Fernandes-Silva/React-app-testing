function Son(props) {
    return (
        <div style = {{background: 'lightgreen'}}>
            <h2>Son</h2>
            <div>{props.children}</div>
        </div>
    )
}

function Daughter({brand, model, children}) {
    return (
        <div style={{ background: 'lightblue' }}>
            <h2>Daughter</h2>
            <p>Brand: {brand}, Model: {model}</p>
            <div>{children}</div>
        </div>
    )
}

function Parent() {
    return (
        <div>
            <h1>The two children</h1>
            <Son>
                <p>This is part of the son component and it was written in the Parent component</p>
            </Son>
            <Daughter>
                <p>This is part of the daughter component and it was written in the Parent component</p>
            </Daughter>
        </div>
    );
}

export default Parent;