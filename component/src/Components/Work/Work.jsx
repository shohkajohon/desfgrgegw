import React from 'react'
import resta from './../../assets/resta.svg'
import russia from './../../assets/russia.svg'
import suppers from './../../assets/suppers.svg'
import flag from './../../assets/flag.svg'
import svaper from './../../assets/svaper.svg'
import Froma from './../../assets/froma.svg'

const Work = () => {
    return (
        <div className="container_content">
            <div className='div'>
                <h1>How <span className='span_p'>we work</span></h1>
                <div className='flex flex-wrap justify-center gap-4'>
                    <img src={resta} alt="resta" />
                    <img src={russia} alt="russia" />
                    <img src={suppers} alt="suppers" />
                    <img src={flag} alt="flag" />
                    <img src={svaper} alt="svaper" />
                    <img src={Froma} alt="froma" />
                    <div className='flex items-center justify-between mt-10 gap-8 tex mr-148'>
                        <h1 className='text-4xl font-extrabold text-gray-400'>We know how</h1>
                    </div>
                  <div className="ml-6 text-xs">
    <p className="text-center max-w-xl">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      Lorem Ipsum has been the industry's standard dummy text ever since the
      1500s, when an unknown printer took a galley of type and scrambled it to
      make a type specimen book. It has survived not only five centuries, but
      also the leap into electronic...
    </p>
  </div>
</div>
 </div>
</div>
    )
}

export default Work
