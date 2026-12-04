import React from 'react'
import Toolbar from './Fragments/Toolbar'
import Grid from './Fragments/Grid'

function Section() {
    return (
        <div className='space-y-2'>
            <Toolbar />
            <Grid />
        </div>
    )
}

export default Section