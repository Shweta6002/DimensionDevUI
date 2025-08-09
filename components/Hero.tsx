import React from 'react'

const Hero = () => {
  return (
    <section className='relative w-full pt-[144px] px-[20px] contain-layout'>
        <div className='absolute top-[160px] left-1/2 -translate-x-1/2 w-[1000px] flex justify-center'>
        <div className='w-full absolute top-0'>
            <div className='rounded-full absolute w-full bg-[#05051e] absolute top-0 h-[1000px] left-1/2 -translate-x-1/2'></div>
            <div className='rounded-full absolute w-[820px] bg-[#05051e] absolute h-[820px] top-[174px] left-1/2 -translate-x-1/2 z-[3]'></div>
            <div className='rounded-full absolute w-[720px] bg-[#05051e] absolute h-[720px] top-[296px] left-1/2 -translate-x-1/2 z-[5]'></div>
        </div>
        <div className='orbit-container w-full relative top-0'>
            <img className='orbiting-image orbiting-image1  orbiting-image-reverse border-0 block object-cover transition-opacity duration-[450ms] ease-[cubic-bezier(0.6,0.6,0,1)]' src="https://www.dimension.dev/build/q-37675410.png" alt="" />
            <img className='orbiting-image orbiting-image2 revolve border-0 block object-cover z-[4] transition-opacity duration-[450ms]' src="https://www.dimension.dev/build/q-37675410.png" alt="" />
        </div>
        <div className="absolute top-[37px] left-[-168px] w-[1336px] h-[706px] bg-cover"
            style={{ backgroundImage: "url(https://www.dimension.dev/build/q-0e379a5f.png)" }}>
           <div className='w-full h-full flex justify-between' style={{
                                      WebkitMaskImage: 'var(--mask-image)',
                                      maskImage: 'var(--mask-image)',
                                      WebkitMaskSize: 'cover',
                                      maskSize: 'cover',
                                      ['--mask-image']: "url('https://www.dimension.dev/build/q-cc423fbc.png)')",  }as any}>
          </div>
        </div>
        </div>
        <div className='text-center items-center relative z-[3] flex flex-col'>
          <a href="/blog/angle-round/" className='rounded-full w-max mx-auto mb-4 px-[14px] py-[4px] relative transition-[box-shadow] duration-[450ms] ease-[cubic-bezier(0.6,0.6,0,1)] backdrop-blur-[6px]'
                style={{
                        background:
                          "linear-gradient(135deg, rgba(202, 183, 255, .04) 0%, rgba(255, 155, 197, .04) 50%, rgba(255, 202, 149, .04) 100%)",
                        boxShadow: "inset 0 -4px 12px #d49eff1f",
                      }}>
                        <span className="bg-clip-text text-transparent [text-fill-color:transparent]"
                                 style={{
                                   backgroundImage: `linear-gradient(135deg, color(display-p3 .7921568627 .7176470588 1 / 1) 0%, color(display-p3 1 .6078431373 .7725490196 / 1) 50%, color(display-p3 1 .7921568627 .5843137255 / 1) 100%)`,
                                   WebkitBackgroundClip: 'text',
                                   WebkitTextFillColor: 'transparent',
                                 }}>Announcing our $1.4M Fundraise</span>
          </a>

          <h1
            className="lg:text-[72px] md:text-[56px] sm:text-[40px] text-[40px] leading-[50px] lg:leading-[80px] md:leading-[70px] font-semibold tracking-tight box-border antialiased"
            style={{
              fontFamily:
                "Onest, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
              fontFeatureSettings: 'inherit',
            }}
          >
            <span className="block bg-gradient-to-b from-[#f0eef9cc] to-[#e2e8ff] bg-clip-text text-transparent">
              Dimension is the new
            </span>
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
              <b className="font-bold">standard for collaboration</b>
            </span>
          </h1>
          <p className='mt-[20px] mt-4 max-w-[455px] text-[#e2e8ffbf] text-[18px] leading-[28px]'>Chat, code, cloud, deployments, and more.</p>
        </div>
        <div className='relative mt-8 z-[6]'>
          <div className='flex flex-col md:flex-row items-center justify-center gap-[20px] transition-[transform,opacity] duration-[450ms] ease-[cubic-bezier(0.6,0.6,0,1)]'>
            <div className='w-[278px] rounded-[8px] relative backdrop-blur-[10px]'>
              <input className='text-base leading-6 w-full bg-transparent px-[14px] py-[9px] text-[#e2e8ff] rounded-lg border border-[rgba(226,232,255,0.1)] transition-[border-color,box-shadow] duration-[200ms] ease-[cubic-bezier(0.6,0.6,0,1)]' placeholder='Email adress...' type="text" />
              <div className='absolute bottom-[-18px] left-[14px] text-[#ec485cb3] translate-x-[-15px] opacity-0 transition-[opacity,transform] duration-[200ms] ease-[cubic-bezier(0.6,0.6,0,1)]'>Ivalid Email address... Try again.</div>
            </div>
            <button className='sm:w-[278px] md:w-[150px] lg:w-[150px] w-[278px] px-[20px] py-[10px] text-white relative rounded-[8px] bg-gradient-to-br from-[#926aff] via-[#ff77b0] to-[#ffb367] transition-[transform,margin-top] duration-[200ms] ease-[cubic-bezier(0.6,0.6,0,1)]'>Join waitlist 
              <div className='pointer-events-none absolute -z-10 w-full h-full top-0 left-0 transition-transform duration-[200ms] [transition-timing-function:cubic-bezier(0.6,0.6,0,1)]'>
                <div className='absolute w-[139px] h-[52px] top-[-4px] left-[-4px] rounded-[12px] z-[2] p-[1px] isolate overflow-hidden'><div className='button-frame hero-action-button139px'></div></div>
                </div>
              </button>
          </div>
        </div>
        <div className='w-full flex justify-start'>
          <div className='min-w-[1216px] h-[766px] block mt-[90px] mx-auto relative z-[1] rounded-t-[18px] isolate overflow-hidden'>
            <img className='w-full h-full object-cover bg-[#05051e] relative z-[1] rounded-inherit' src="https://www.dimension.dev/build/q-3559dadb.png" alt="" />
            <div className="p-[1px] pt-[1px] pb-0 absolute inset-0 z-[4] rounded-inherit"
                            style={{
                              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                              maskComposite: 'exclude',
                            }}> <div className='hero-preview-animation-line '></div> 
                            <div className='hero-preview-animation-line rotating-line2'></div></div>
            </div>
        </div>
    </section>
  )
}

export default Hero