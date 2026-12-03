import React from 'react'
import Link from 'next/link'
function MagiaDoJSX() {
    const magia = <strong>Html dentro do js</strong>
    const tec = "hmtl e js"
  return (
    <div>
        <p>magia = {magia}</p>
        <p>components usados = {tec}</p>



        <Link href="/contador">
            Counter
        </Link>
    </div>
  )
}

export default MagiaDoJSX