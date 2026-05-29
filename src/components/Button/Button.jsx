import React from 'react'

const Button = ({val}) => {
  return (
    
    <button class="rounded-md bg-sky-400 px-3 py-2 text-sm font-semibold text-white inset-ring-1 inset-ring-white/5 hover:bg-white/20 cursor-pointer">
        {val}
    </button>
  )
}

export default Button