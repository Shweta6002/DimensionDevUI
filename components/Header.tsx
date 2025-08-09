import Image from 'next/image';

const Header = () => {
  return (
    <div className="text-white">
      <header className="header-wrapper">
        <div className="header-container">
          <a className="header-logo" href="/">
            <img
              className="logo-img"
              src="https://www.dimension.dev/build/q-715f17d1.png"
              alt="Dimension logo"
            />
            <span className="logo-text">Dimension</span>
          </a>
          <nav className="header-nav hidden lg:block">
            <div className='header-nav-bg w-[111px] -translate-x-[80px] opacity-0 transition-opacity duration-[450ms] ease-[cubic-bezier(0.6,0.6,0,1)]'></div>
            <ul>
            <li>
                <a href="/about" className='header-nav-item'>About</a></li>
            <li>
                <a href="/careers" className='header-nav-item '>Careers</a></li>
            <li>
                <a href="/blog" className='header-nav-item '>Blog</a></li>
            <li>
                <a href="/changelog" className='header-nav-item'>Changelog</a></li>
            <li>
                <button className='header-nav-action'>Join wailist</button>
                
            </li></ul>
          </nav>
          <button className='header-action'> 
            <span>Join waitlist</span>
          </button>
        </div>
      </header>

      <img className='lights' src="https://www.dimension.dev/build/q-9f76d447.png" alt="" />
    </div>
  )
}

export default Header