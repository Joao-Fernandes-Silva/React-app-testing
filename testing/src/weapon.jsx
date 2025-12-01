function Shoot() {
    const shoot = (target, event) => {
        alert(target + ' ' + event.type);
        
    }
    return (
        <button
            onClick={(event) => {
                const random = Math.random();
                if (random > 0.5) {
                    shoot('Target hit', event)
                } else {
                    shoot('Missed!', event)
                }
            }}
        > Fire
        </button>
    )
}
export default Shoot;