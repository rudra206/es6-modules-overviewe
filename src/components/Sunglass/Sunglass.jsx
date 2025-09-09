import React, { useEffect } from 'react';

import Watch from '../Watch/Watch';
import './sunglass.css'
import { add, multiply,divedTheFirstNumberByTheSecondNumber as divide } from '../../Utils/calculate';
// import add from '../../Utils/calculate';


const Sunglass = () => {
    const first = 55;
    const second = 199;
    const sum = add(first, second);
    const mult = multiply(first, second);
    const vag = divide (first, second);

    useEffect()
    return (
        <div>
            <Watch> </Watch>
        </div>
    );
};

export default Sunglass;