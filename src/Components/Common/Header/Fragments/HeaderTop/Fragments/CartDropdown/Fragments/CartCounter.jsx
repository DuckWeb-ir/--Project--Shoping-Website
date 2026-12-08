import React, { useState } from 'react'
import Counter from '../../../../../../../Ui/Counter'

function CartCounter() {
    const [count, setCount] = useState(1)
    return (

        <Counter value={count} onChange={setCount} size="sm" />
    )
}

export default CartCounter