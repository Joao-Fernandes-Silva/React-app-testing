function Success() {
    return <h1>Success!</h1>
}

function Fail() {
    return <h1>Fail!</h1>
}

function Control(props) {
    const control = props.control;
    if (control) {
        return <Success />;
    } else {
        return <Fail />;
    }
}

export default Control;